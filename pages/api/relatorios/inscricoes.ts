import { NextApiRequest, NextApiResponse } from 'next';
import { getConnection } from '../../../lib/database';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { data_inicio, data_fim, status_inscricao, id_curso } = req.query;

  try {
    const pool = await getConnection();
    let query = `
      SELECT 
        i.id_inscricao,
        i.data_inscricao,
        i.status_inscricao,
        i.valor_pago,
        i.data_pagamento,
        i.forma_pagamento,
        s.nome as socio_nome,
        s.cpf as socio_cpf,
        s.email as socio_email,
        s.categoria_socio,
        c.nome as curso_nome,
        c.data_inicio as curso_data_inicio,
        c.data_fim as curso_data_fim,
        c.valor as curso_valor
      FROM inscricoes i
      INNER JOIN socios s ON i.id_socio = s.id_socio
      INNER JOIN cursos c ON i.id_curso = c.id_curso
      WHERE 1=1
    `;

    const request = pool.request();

    if (data_inicio) {
      query += ' AND i.data_inscricao >= @data_inicio';
      request.input('data_inicio', data_inicio);
    }

    if (data_fim) {
      query += ' AND i.data_inscricao <= @data_fim';
      request.input('data_fim', data_fim);
    }

    if (status_inscricao) {
      query += ' AND i.status_inscricao = @status_inscricao';
      request.input('status_inscricao', status_inscricao);
    }

    if (id_curso) {
      query += ' AND c.id_curso = @id_curso';
      request.input('id_curso', id_curso);
    }

    query += ' ORDER BY i.data_inscricao DESC';

    const result = await request.query(query);

    res.status(200).json({
      success: true,
      data: result.recordset,
      total: result.recordset.length
    });
  } catch (error) {
    console.error('Erro ao buscar inscrições:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error instanceof Error ? error.message : 'Erro desconhecido'
    });
  }
}
