export interface task {
    id: number;
    title: string;
    description?: string;
    status: boolean;
}

let tasks: task[] = []

export class taskService {
    createTaskService(title: string, description?: string): task {
        const newTask: task = {
            id: Math.floor(Math.random() * 90000),
            title: title,
            status: false,
        }

        if (description !== undefined) {
            newTask.description = description;
        }

        tasks.push(newTask);
        return newTask;
    }

    getAllTasks(statusFilter?: string): task[] {
        if(statusFilter !== undefined) {
            const isCompleted = statusFilter === 'true';
            return tasks.filter(task => task.status === isCompleted);
        }
        return tasks;
    }

    getTaskByID(id: number): task | undefined {
        return tasks.find(task => task.id === id);
    }

    updateTask(id: number, updateData: Partial<task>): task | null {
        const taskIndex = tasks.findIndex(task => task.id === id);
        if (taskIndex === -1){
            return null;
        }

        tasks[taskIndex] = {...tasks[taskIndex], ...updateData} as task;
        return tasks[taskIndex];

    }

    deleteTask(id: number): boolean {
        const initialLength = tasks.length;
        tasks = tasks.filter(task => task.id !== id);
        return tasks.length !== initialLength;
    }
}




