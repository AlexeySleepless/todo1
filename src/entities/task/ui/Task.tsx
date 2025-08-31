import { ListItem, ListItemText } from "@mui/material";
import type { ITask } from "../model/types";

interface ITaskProps {
    task: ITask;
    completeAction?: React.ReactNode;
}

export const Task: React.FunctionComponent<ITaskProps> = ({
    task,
    completeAction,
}) => {
    const {description, completed} = task;
    return(
        <ListItem
            disablePadding
            data-testid="task-item"
            sx={{
                padding: '5px',
                alignItems: 'center',
                backgroundColor: "#fff",

            }}
        >
            {completeAction}
            <ListItemText
                primary={description}
                slotProps={{
                    primary: {
                        sx: {
                            fontSize: '1rem',
                            color: completed ? 'gray' : 'inherit',
                            textDecoration: completed ? 'line-through' : 'none',
                            userSelect: 'none',
                        },
                    },
                }}
            />
        </ListItem>
    )
}