import Ajv from 'ajv';

const ajv = new Ajv();

export function validateSchema(responsebody: unknown, schema: object): void {
    
    const validate = ajv.compile(schema);
    const valid = validate(responsebody);

    if(!valid) {
        console.error('schema validation error', validate.errors);
    }

    if(!valid) {
        throw new Error(`schema validation failed: ${JSON.stringify(validate.errors)}`);
    }

}