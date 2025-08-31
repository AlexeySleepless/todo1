import type { ITask } from "@entities/task";
import { Button, Dialog, DialogActions, DialogContent, DialogContentText } from "@mui/material";
import { useState } from "react";

interface IClearCompletedTasksProps {
    tasks: ITask[];
    setTasks: (arg: ITask[]) => void,
}

export const ClearCompletedTasks: React.FunctionComponent<IClearCompletedTasksProps> = ({
    tasks,
    setTasks
}) => {
    const [open, setOpen] = useState<boolean>(false);

    // открытие диалогового окна подтверждения удаления
    const initClear = (
        event: React.MouseEvent<HTMLElement, MouseEvent>,
    ) => {
        event.stopPropagation();
        setOpen(true);
    };

    // закрытие диалогового окна подтверждения удаления
    const closeDialog = () => {
        setOpen(false);
    };

    // удаление завершенных задач
    const clearCompleted = () => {
        const activeTasks = tasks.filter(task => !task.completed);
        setTasks(activeTasks);
        closeDialog();
    }
    return(
        <>
            <Button 
                variant="text"
                size="small"
                onClick={initClear}
            >
                Очистить завершенные
            </Button>
            <Dialog
                open={open}
                onClose={closeDialog}
            >
                <DialogContent>
                    <DialogContentText>
                        Вы уверенны, что хотите удалить все завершенные задачи?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={closeDialog}>Нет</Button>
                    <Button 
                        onClick={clearCompleted}
                        aria-label={"Удалить завершенные"}
                    >
                        Да
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}