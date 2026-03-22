import { Request, Response } from 'express';
import { taskService } from '../services/taskService';

const service = new taskService();

class TaskController {
  
  create(req: Request, res: Response) {
    try {
      const {title, description} = req.body;
      
      if (!title) {
        return res.status(400).json({ error: "O campo título é obrigatório." });
      }

      const newTask = service.createTaskService(title, description);
      
      return res.status(201).json(newTask);
      
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json({ error: error.message });
      }
      return res.status(500).json({ error: "Erro desconhecido ao criar tarefa." });
    }
  }

  getAll(req: Request, res: Response) {
    try {
      const statusFilter = req.query.status as string | undefined;
      
      const tasks = service.getAllTasks(statusFilter);
      return res.status(200).json(tasks);
      
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json({ error: error.message });
      }
      return res.status(500).json({ error: "Erro interno ao buscar tarefas." });
    }
  }

  getById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      
      const task = service.getTaskByID(id);
      
      if (!task) {
        return res.status(404).json({ error: "Tarefa não encontrada." });
      }
      
      return res.status(200).json(task);
      
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json({ error: error.message });
      }
      return res.status(500).json({ error: "Erro interno ao buscar tarefa." });
    }
  }

  update(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const { title, description, status } = req.body;

      const updatedTask = service.updateTask(id, { title, description, status });
      
      if (!updatedTask) {
        return res.status(404).json({ error: "Tarefa não encontrada para atualização." });
      }
      
      return res.status(200).json(updatedTask);
      
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json({ error: error.message });
      }
      return res.status(500).json({ error: "Erro interno ao atualizar tarefa." });
    }
  }

  delete(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      
      const isDeleted = service.deleteTask(id);

      if (!isDeleted) {
        return res.status(404).json({ error: "Tarefa não encontrada para exclusão." });
      }
      
      return res.status(204).send();
      
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).json({ error: error.message });
      }
      return res.status(500).json({ error: "Erro interno ao deletar tarefa." });
    }
  }
}

export default TaskController ;