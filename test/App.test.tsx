import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { App } from '@app/App';

const newTaskPlaceholder = /Новая задача/i;
const addTaskBtnLabel = /Создать задачу/i;
const checkedLabel = /Возобновить задачу/i;
const uncheckedLabel = /Завершить задачу/i;

function addTaskProcess(input: HTMLElement, btn: HTMLElement, description: string): void{
    fireEvent.input(input, {
        target: {value: description}
    });
    fireEvent.click(btn);
}

function getCountOfActiveTask(count: number): string{
    return `Кол-во активных задач: ${count}`;
}

describe('Тестирование App', () => {

    test('Тестирование создания задачи', async () => {
        render(<App/>);
        const newTaskDescription = `Описание новой задачи: ${Date.now()}`;
        const input = screen.getByPlaceholderText(newTaskPlaceholder);
        expect(input).toContainHTML('');
        fireEvent.input(input, {
            target: {value: newTaskDescription}
        });
        expect(input).toContainHTML(newTaskDescription);
        const btn = screen.getByLabelText(addTaskBtnLabel);
        fireEvent.click(btn)
        const task = await screen.findByText(newTaskDescription);
        expect(task).toBeInTheDocument();
    });

    test('Тестирование отметки задачи как выполненной', async () => {
        render(<App/>);
        const newTaskDescription = `Описание новой задачи: ${Date.now()}`;
        const input = screen.getByPlaceholderText(newTaskPlaceholder);
        const btn = screen.getByLabelText(addTaskBtnLabel);
        addTaskProcess(input, btn, newTaskDescription);
        const checkBox = screen.getByLabelText(uncheckedLabel);
        fireEvent.click(checkBox);
        const checked = await screen.findByLabelText(checkedLabel);
        expect(checked).toBeInTheDocument();
    });

    test('Тестирование добавления нескольких задач и проверка счетчика', async () => {
        render(<App/>);
        const newTaskDescription = `Описание новой задачи`;
        const count = 5;
        const needlabel = getCountOfActiveTask(count);
        const input = screen.getByPlaceholderText(newTaskPlaceholder);
        const btn = screen.getByLabelText(addTaskBtnLabel);
        for(let i = 0; i < count; i++){
            addTaskProcess(input, btn, newTaskDescription);
        }
        const label = await screen.findByText(needlabel);
        expect(label).toBeInTheDocument();
    });

    test('Тестирование фильтрации активных задач', async () => {
        render(<App/>);
        const newTaskDescription = `Описание новой задачи`;
        const count = 5;
        const completeCount = 2;
        const restCount = count - completeCount;
        const needlabel = getCountOfActiveTask(restCount);
        const input = screen.getByPlaceholderText(newTaskPlaceholder);
        const btn = screen.getByLabelText(addTaskBtnLabel);

        // создаем 5 задач
        for(let i = 0; i < count; i++){
            addTaskProcess(input, btn, newTaskDescription);
        }

        // завершаем первые две
        const checkBoxes = await screen.findAllByLabelText(uncheckedLabel);
        expect(checkBoxes.length).toBe(count);
        checkBoxes.slice(0, completeCount).forEach(checkBox => {
            fireEvent.click(checkBox)
        })

        //кликаем на активные задачи
        const activeTasksBtn = screen.getByLabelText(/Активные/i);
        fireEvent.click(activeTasksBtn);

        //проверяем количество задач
        const tasks = await screen.findAllByTestId("task-item");
        expect(tasks.length).toBe(restCount);

        //проверяем количество задач на счетчике
        const label = await screen.findByText(needlabel);
        expect(label).toBeInTheDocument();
    });

    test('Тестирование фильтрации завершенных задач', async () => {
        render(<App/>);
        const newTaskDescription = `Описание новой задачи`;
        const count = 5;
        const completeCount = 3;
        const input = screen.getByPlaceholderText(newTaskPlaceholder);
        const btn = screen.getByLabelText(addTaskBtnLabel);
        // создаем 5 задач
        for(let i = 0; i < count; i++){
            addTaskProcess(input, btn, newTaskDescription)
        }

        // завершаем первые три
        const checkBoxes = await screen.findAllByLabelText(uncheckedLabel);
        expect(checkBoxes.length).toBe(count);
        checkBoxes.slice(0, completeCount).forEach(checkBox => {
            fireEvent.click(checkBox)
        })

        //кликаем на завершенные задачи
        const activeTasksBtn = screen.getByLabelText(/Завершенные/i);
        fireEvent.click(activeTasksBtn);

        //проверяем количество задач
        const tasks = await screen.findAllByTestId("task-item");
        expect(tasks.length).toBe(completeCount);
    });

    test('Тестирование удаления завершенных задач', async () => {
        render(<App/>);
        const newTaskDescription = `Описание новой задачи`;
        const count = 5;
        const completeCount = 4;
        const input = screen.getByPlaceholderText(newTaskPlaceholder);
        const btn = screen.getByLabelText(addTaskBtnLabel);
        
        // создаем 5 задач
        for(let i = 0; i < count; i++){
            addTaskProcess(input, btn, newTaskDescription)
        }

        // завершаем первые четыре
        const checkBoxes = await screen.findAllByLabelText(uncheckedLabel);
        expect(checkBoxes.length).toBe(count);
        checkBoxes.slice(0, completeCount).forEach(checkBox => {
            fireEvent.click(checkBox)
        })

        // вызываем всплывающее окно подтверждения удаления
        const initDeleteBtn = screen.getByText(/Очистить завершенные/i);
        fireEvent.click(initDeleteBtn)

        // удаляем
        const deleteBtn = await screen.findByText("Да");
        fireEvent.click(deleteBtn);

        //проверяем количество задач
        const tasks = await screen.findAllByTestId("task-item");
        expect(tasks.length).toBe(count-completeCount);
        screen.debug();
    })
})