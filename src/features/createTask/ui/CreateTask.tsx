import type { ITask } from "@entities/task";
import ExpandMore from "@mui/icons-material/ExpandMore";
import { Box, IconButton, TextField } from "@mui/material";
import { useState } from "react";

interface ICreateTaskProps {
    tasks: ITask[];
    setTasks: (arg: ITask[]) => void,
}

export const CreateTask: React.FunctionComponent<ICreateTaskProps> = ({
    tasks,
    setTasks
}) => {
    const [newTaskText, setNewTaskText] = useState<string>("");
    const emptyFlag: boolean = newTaskText.trim()==="";
    const changeHandler = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setNewTaskText(event.target.value);
    }
    const addTask = (
        event: React.MouseEvent<HTMLButtonElement, MouseEvent>
    ) => {
        event.preventDefault();
        const newTask: ITask = {
            id: Date.now(),
            description: newTaskText,
            completed: false,
        }
        if(emptyFlag){
            return;
        }
        setTasks([...tasks, newTask]);
        setNewTaskText("");
    }
    return(
        <Box
          sx={{
            backgroundColor: "#fff",
            minHeight: "60px",
            position: "sticky",
            zIndex: "100",
            top: 0,
            padding: "5px",
            paddingRight: "25px",
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            alignItems: "center",
            marginBottom: "1px"
          }}
        >
            <IconButton
                aria-label="Создать задачу"
                size="large"
                sx={{
                    minWidth: 60,
                    minHeight: 60,
                    padding: 0,
                    "@media (pointer: coarse)": {
                        "&:hover": {
                            backgroundColor: "transparent"
                        }
                    }
                }}
                onClick={addTask}
            >
                <ExpandMore  sx={{
                    fontSize: "40px"
                }}/>
            </IconButton>
            <TextField
                sx={{
                    flexGrow: 1,
                    justifyContent: "center",
                    "& .MuiInput-underline:before":{
                        borderBottomColor: "transparent"
                    },
                    "& .MuiInput-underline:hover:before":{
                        borderBottomColor: "#b0b0b0 !important"
                    }
                }}
                value={newTaskText}
                multiline
                onChange={changeHandler}
                size="medium"
                variant="standard"
                placeholder="Новая задача"
                maxRows={5}
            />
        </Box>
    )
}