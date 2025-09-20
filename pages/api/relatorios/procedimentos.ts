import { NextApiRequest, NextApiResponse } from 'next';
import { getConnection } from '../../../lib/database';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { data_inicio, data_fim, tipo_procedimento } = req.query;

  try {
    const pool = await getConnection();
    let query = `
      SELECT 
        pr.id_procedimento,
        pr.data_procedimento,
        pr.descricao,
        pr.valor,
        pr.status,
        p.nome as paciente_nome,
        p.cpf as paciente_cpf,
        m.nome as medico_nome,
        tp.nome as tipo_procedimento,
        tp.categoria
      FROM procedimentos pr
      INNER JOIN pacientes p ON pr.id_paciente = p.id_paciente
      INNER JOIN medicos m ON pr.id_medico = m.id_medico
      LEFT JOIN tipos_procedimento tp ON pr.id_tipo_procedimento = tp.id_tipo_procedimento
      WHERE 1=1
    `;

    const request = pool.request();

    if (data_inicio) {
      query += ' AND pr.data_procedimento >= @data_inicio';
      request.input('data_inicio', data_inicio);
    }

    if (data_fim) {
      query += ' AND pr.data_procedimento <= @data_fim';
      request.input('data_fim', data_fim);
    }

    if (tipo_procedimento) {
      query += ' AND tp.nome LIKE @tipo_procedimento';
      request.input('tipo_procedimento', `%${tipo_procedimento}%`);
    }

    query += ' ORDER BY pr.data_procedimento DESC';

    const result = await request.query(query);

    res.status(200).json({
      success: true,
      data: result.recordset,
      total: result.recordset.length
    });
  } catch (error) {
    console.error('Erro ao buscar procedimentos:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error instanceof Error ? error.message : 'Erro desconhecido'
    });
  }
}
