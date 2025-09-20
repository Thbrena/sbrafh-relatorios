import { NextApiRequest, NextApiResponse } from 'next';
import { getConnection } from '../../../lib/database';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const pool = await getConnection();
    const result = await pool.request().query(`
      SELECT 
        s.id_socio,
        s.nome,
        s.cpf,
        s.data_nascimento,
        s.telefone,
        s.email,
        s.endereco,
        s.cidade,
        s.estado,
        s.cep,
        s.data_associacao,
        s.status_associacao,
        s.categoria_socio,
        COUNT(i.id_inscricao) as total_inscricoes
      FROM socios s
      LEFT JOIN inscricoes i ON s.id_socio = i.id_socio
      GROUP BY s.id_socio, s.nome, s.cpf, s.data_nascimento, s.telefone, 
               s.email, s.endereco, s.cidade, s.estado, s.cep, s.data_associacao,
               s.status_associacao, s.categoria_socio
      ORDER BY s.nome
    `);

    res.status(200).json({
      success: true,
      data: result.recordset,
      total: result.recordset.length
    });
  } catch (error) {
    console.error('Erro ao buscar sócios:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error instanceof Error ? error.message : 'Erro desconhecido'
    });
  }
}
