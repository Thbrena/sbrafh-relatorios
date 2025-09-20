import { NextApiRequest, NextApiResponse } from 'next';
import { getConnection } from '../../../lib/database';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { data_inicio, data_fim, status } = req.query;

  try {
    const pool = await getConnection();
    let query = `
      SELECT 
        c.id_curso,
        c.nome as curso_nome,
        c.descricao,
        c.data_inicio,
        c.data_fim,
        c.carga_horaria,
        c.valor,
        c.status,
        c.vagas_total,
        c.vagas_ocupadas,
        i.nome as instrutor_nome,
        cat.nome as categoria_nome,
        COUNT(ins.id_inscricao) as total_inscricoes
      FROM cursos c
      LEFT JOIN instrutores i ON c.id_instrutor = i.id_instrutor
      LEFT JOIN categorias_curso cat ON c.id_categoria = cat.id_categoria
      LEFT JOIN inscricoes ins ON c.id_curso = ins.id_curso
      WHERE 1=1
    `;

    const request = pool.request();

    if (data_inicio) {
      query += ' AND c.data_inicio >= @data_inicio';
      request.input('data_inicio', data_inicio);
    }

    if (data_fim) {
      query += ' AND c.data_fim <= @data_fim';
      request.input('data_fim', data_fim);
    }

    if (status) {
      query += ' AND c.status = @status';
      request.input('status', status);
    }

    query += ' GROUP BY c.id_curso, c.nome, c.descricao, c.data_inicio, c.data_fim, c.carga_horaria, c.valor, c.status, c.vagas_total, c.vagas_ocupadas, i.nome, cat.nome ORDER BY c.data_inicio DESC';

    const result = await request.query(query);

    res.status(200).json({
      success: true,
      data: result.recordset,
      total: result.recordset.length
    });
  } catch (error) {
    console.error('Erro ao buscar cursos:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error instanceof Error ? error.message : 'Erro desconhecido'
    });
  }
}
