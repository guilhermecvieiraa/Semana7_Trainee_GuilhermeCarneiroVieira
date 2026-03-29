import { prisma } from "../config/prismaClient";
import { Prisma } from '@prisma/client';

export class taskService {

    async createTaskService(title: string, description?: string) {
    return await prisma.task.create({
      data: {
        title: title,
        description: description ?? null, 
        completed: false
      }
    });
  }

    async getAllTasks(completedFilter?: string) {
        if (completedFilter !== undefined) {
            const isCompleted = completedFilter === 'true';
            return await prisma.task.findMany({
            where: { completed: isCompleted }
        });
    }
    return await prisma.task.findMany();
  }

    async getTaskByID(id: number) {
    return await prisma.task.findUnique({
      where: { id: id }
    });
  }

    async updateTask(id: number, updateData: { title?: string; description?: string; completed?: boolean }) {
    try {
      
      return await prisma.task.update({
        where: { id: id },
        data: {
          ...(updateData.title !== undefined && { title: updateData.title }),
          ...(updateData.description !== undefined && { description: updateData.description }),
          ...(updateData.completed !== undefined && { completed: updateData.completed })
        }
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        return null; 
      }
      throw error;
    }
  }

    async deleteTask(id: number) {
    try {
      await prisma.task.delete({ where: { id: id } });
      return true; 
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        return false; 
      }
      throw error;
    }
  }
}




