 'use server'
import { revalidateTag } from "next/cache";

export const tagRevalidate = async(tag : string) => {

    revalidateTag(tag)
   
}