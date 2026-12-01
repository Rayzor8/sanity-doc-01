import { ImageRule, ImageValue } from 'sanity'


export const validateImageSize = (
  maxSizeInMB: number = 1,
  isRequired: boolean = true
) => {
  return (Rule: ImageRule) => {
    const baseRule = isRequired ? Rule.required() : Rule

    return baseRule.custom(async (value: ImageValue | undefined, context) => {
      if (!value?.asset?._ref) {
        return true
      }

      const client = context.getClient({ apiVersion: '2024-01-01' })
      const size = await client.fetch<number | null>(
        `*[_id == $id][0].size`,
        { id: value.asset._ref }
      )

      const maxBytes = maxSizeInMB * 1024 * 1024

      if (size && size > maxBytes) {
        return `The image size exceeds the maximum limit of ${maxSizeInMB}MB. Please upload a smaller image.`
      }

      return true
    })
  }
}