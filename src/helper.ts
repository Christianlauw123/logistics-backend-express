import z from "zod";

const IdValidation = z.uuid("Invalid identifier")

export {
    IdValidation
}