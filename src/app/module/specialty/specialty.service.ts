import { Specialty } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createSpecialty = async (payload : Specialty) : Promise<Specialty> => {
    const result = await prisma.specialty.create({
        data: payload
    });
    return result;
};

const getAllSpecialty = async () : Promise<Specialty[]> => {
    const result = await prisma.specialty.findMany();
    return result;
}

const deleteSpecialty = async(id: string) : Promise<Specialty> => {
    const result = await prisma.specialty.delete({
        where: {id}
    });
    return result;
};

const updateSpecialty = async(id: string, payload: Specialty) : Promise<Specialty> => {
    const result = await prisma.specialty.update({
        where: {id},    
        data: payload
    });
    return result;
};

const getSpecialtyById = async (id: string) : Promise<Specialty | null> => {
    const result = await prisma.specialty.findUnique({
        where: {id}
    });
    return result;
}   


export const SpecialtyService = {
    createSpecialty,
    getAllSpecialty,
    deleteSpecialty,
    updateSpecialty,
    getSpecialtyById
};