import { prisma } from '../config/database.js';
import { AppError } from '../utils/errors/AppError.js';

/**
 * Controller para gerenciar requisições administrativas
 */
export class AdminController {
  /**
   * Obtém estatísticas gerais do sistema
   * @param {Request} req - Objeto de requisição Express
   * @param {Response} res - Objeto de resposta Express
   * @param {Function} next - Função next do Express
   */
  async getStats(req, res, next) {
    try {
      // Verifica se o usuário tem permissão de administrador
      if (req.user.tipoNome !== 'ADMINISTRADOR') {
        return res.status(403).json({ message: 'Acesso negado. Permissão de administrador necessária.' });
      }

      // Obtém total de usuários
      const totalUsers = await prisma.user.count();
      
      // Obtém total de enquetes ativas
      const activePolls = await prisma.enquete.count({
        where: { ativa: true }
      });
      
      // Obtém total de votos
      const totalVotes = await prisma.voto.count();
      
      // Obtém total de comentários
      const totalComments = await prisma.comentario.count();
      
      // Obtém dados de hoje
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      // Usuários criados hoje
      const newUsersToday = await prisma.user.count({
        where: {
          createdAt: {
            gte: today
          }
        }
      });
      
      // Enquetes criadas hoje
      const newPollsToday = await prisma.enquete.count({
        where: {
          criadoEm: {
            gte: today
          }
        }
      });
      
      // Votos registrados hoje
      const votesToday = await prisma.voto.count({
        where: {
          createdAt: {
            gte: today
          }
        }
      });
      
      // Comentários de hoje
      const commentsToday = await prisma.comentario.count({
        where: {
          criadoEm: {
            gte: today
          }
        }
      });
      
      // Obtém distribuição de usuários por tipo
      const userTypesData = await prisma.tipoUsuario.findMany({
        select: {
          id: true,
          nome: true,
          _count: {
            select: { usuarios: true }
          }
        }
      });
      
      // Formata os dados de tipos de usuário
      const userTypes = userTypesData.map(type => {
        return {
          id: type.id,
          nome: type.nome,
          count: type._count.usuarios,
          percentage: totalUsers > 0 
            ? Math.round((type._count.usuarios / totalUsers) * 100) 
            : 0
        };
      });
      
      return res.status(200).json({
        totalUsers,
        activePolls,
        totalVotes,
        totalComments,
        newUsersToday,
        newPollsToday,
        votesToday,
        commentsToday,
        userTypes
      });
    } catch (error) {
      if (error instanceof AppError) {
        return res.status(error.statusCode).json({ message: error.message });
      }
      next(error);
    }
  }
}

export default new AdminController();