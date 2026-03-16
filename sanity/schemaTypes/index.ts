import { type SchemaTypeDefinition } from 'sanity'
import { schoolType } from './schoolType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [schoolType],
}
