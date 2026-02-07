/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response } from "express";
import { SpecialtyService } from "./specialty.service";

const createSpecialty = async (req: Request, res: Response) => {
    const payload = req.body;
        try {
            const result = await SpecialtyService.createSpecialty(payload);

            res.status(200).json({
                success : true,
                message: "Specialty created successfully",
                data: result
            })
        } catch (error: any) {
            console.log("Specialty Create Error: ", error);
            res.status(500).json({
                success : false,
                message: "Specialty created failed",
                error: error.message
            })
        }
};

const getAllSpecialty = async (req: Request, res: Response) =>{
    try {
        const result = await SpecialtyService.getAllSpecialty();

        res.status(200).json({
            success : true,
            message: "Specialty get successfully",
            data: result
        })
    } catch (error: any) {
        res.status(500).json({
            success : false,
            message: "Specialty created failed",
            error: error.message
        })
    }
};

const deleteSpecialty = async (req: Request, res: Response) =>{
    const {id} = req.params;
    try {
        const result = await SpecialtyService.deleteSpecialty(id as string)

        res.status(200).json({
            success : true,
            message: "Specialty deleted successfully",
            data: result    
        })
    } catch (error : any) {
        res.status(500).json({
            success : false,
            message: "Specialty deleted failed",
            error: error.message
        })
    }
};

const updateSpecialty = async (req: Request, res: Response) =>{
    const {id} = req.params;
    const payload = req.body;
    try {
        const result = await SpecialtyService.updateSpecialty(id as string, payload)
        res.status(200).json({
            success : true,
            message: "Specialty updated successfully",
            data: result    
        })
    } catch (error: any) {
        res.status(500).json({
            success : false,
            message: "Specialty updated failed",
            error: error.message
        })
    }
};

const getSpecialtyById = async (req: Request, res: Response) => {
    const {id} = req.params;

    try {
        const result = await SpecialtyService.getSpecialtyById(id as string);

       if(!result) {
        res.status(404).json({
            success : false,
            message: "Specialty not found",
        })
       } 
        res.status(200).json({
            success : true,
            message: "Specialty get successfully",
            data: result
        })

    } catch (error: any) {
        res.status(500).json({
            success : false,
            message: "Specialty get failed",
            error: error.message
        })
    }
}

export const SpecialtyController = {
    createSpecialty,
    getAllSpecialty,
    deleteSpecialty,
    updateSpecialty,
    getSpecialtyById
};