import type { ITask } from "@entities/task";
import type { filtersName } from "./const";

// тип для создания объектов-соответсвтий
type FiltersDictType = typeof filtersName;

// тип фильтров
export type FiltersType = keyof FiltersDictType;

// тип объекта фильтров
export type FiltersObjType = Partial<Pick<ITask, 'completed'>>;

// интерфейс описания фильтра
export interface IFilterDescription{
    label: string,
    filters: FiltersObjType,
}

// тип сборника фильтров
export type FilterDictDescription = {
    [Key in keyof FiltersDictType]: IFilterDescription
}

