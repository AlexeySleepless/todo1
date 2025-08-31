import type { ITask } from "@entities/task";
import type { FiltersObjType, FiltersType } from "../models/types";
import { filterParity } from "../models/const";


export const filterFn = (filters: FiltersType): (task: ITask)=>boolean => {
    return (task: ITask)=>{
        const filtersObj: FiltersObjType = filterParity[filters].filters;
        if(!('completed' in filtersObj)){
            return true
        }
        return task.completed===filtersObj.completed;
    }
}