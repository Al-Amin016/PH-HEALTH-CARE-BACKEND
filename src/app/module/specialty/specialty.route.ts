import { Router } from "express"
import { SpecialtyController } from "./specialty.controller";

const route = Router();

route.get('/', SpecialtyController.getAllSpecialty);
route.get('/:id', SpecialtyController.getSpecialtyById);

route.post('/', SpecialtyController.createSpecialty);
route.delete('/:id', SpecialtyController.deleteSpecialty);
route.put('/:id', SpecialtyController.updateSpecialty);



export const specialtyRoute = route;