import { NextApiRequest, NextApiResponse } from 'next';
import { getConnection } from '../../../lib/database';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { data_inicio, data_fim, tipo } = req.query;

  try {
    const pool = await getConnection();
    let query = `
      SELECT 
        'Inscricao' as tipo_transacao,
        i.id_inscricao as id_transacao,
        i.data_inscricao as data_transacao,
        s.nome as socio_nome,
        c.nome as descricao,
        i.valor_pago as valor,
        i.status_inscricao as status,
        'Receita' as categoria,
        i.forma_pagamento
      FROM inscricoes i
      INNER JOIN socios s ON i.id_socio = s.id_socio
      INNER JOIN cursos c ON i.id_curso = c.id_curso
      WHERE i.status_inscricao = 'Confirmada' AND i.valor_pago IS NOT NULL
      
      UNION ALL
      
      SELECT 
        'Anuidade' as tipo_transacao,
        a.id_anuidade as id_transacao,
        a.data_pagamento as data_transacao,
        s.nome as socio_nome,
        'Anuidade ' + CAST(a.ano AS VARCHAR) as descricao,
        a.valor_pago as valor,
        a.status as status,
        'Receita' as categoria,
        a.forma_pagamento
      FROM anuidades a
      INNER JOIN socios s ON a.id_socio = s.id_socio
      WHERE a.status = 'Pago' AND a.valor_pago IS NOT NULL
    `;

    const request = pool.request();

    if (data_inicio) {
      query = query.replace('WHERE i.status_inscricao', 'WHERE i.data_inscricao >= @data_inicio AND i.status_inscricao');
      query = query.replace('WHERE a.status', 'WHERE a.data_pagamento >= @data_inicio AND a.status');
      request.input('data_inicio', data_inicio);
    }

    if (data_fim) {
      query = query.replace('AND i.status_inscricao', 'AND i.data_inscricao <= @data_fim AND i.status_inscricao');
      query = query.replace('AND a.status', 'AND a.data_pagamento <= @data_fim AND a.status');
      request.input('data_fim', data_fim);
    }

    query += ' ORDER BY data_transacao DESC';

    const result = await request.query(query);

    // Calcular totais
    const total_receita = result.recordset.reduce((sum: number, item: any) => sum + (item.valor || 0), 0);
    const total_transacoes = result.recordset.length;

    res.status(200).json({
      success: true,
      data: result.recordset,
      resumo: {
        total_receita,
        total_transacoes,
        media_por_transacao: total_transacoes > 0 ? total_receita / total_transacoes : 0
      }
    });
  } catch (error) {
    console.error('Erro ao buscar dados financeiros:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno do servidor',
      error: error instanceof Error ? error.message : 'Erro desconhecido'
    });
  }
}
