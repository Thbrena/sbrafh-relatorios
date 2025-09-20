'use client'

import { useState } from 'react'
import { FileText, Users, GraduationCap, DollarSign, Download, Filter, UserCheck } from 'lucide-react'

export default function Home() {
  const [activeReport, setActiveReport] = useState<string>('')

  const reports = [
    {
      id: 'socios',
      title: 'Relatório de Sócios',
      description: 'Lista completa de sócios da associação',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      id: 'cursos',
      title: 'Relatório de Cursos',
      description: 'Cursos oferecidos e suas informações',
      icon: GraduationCap,
      color: 'bg-green-500'
    },
    {
      id: 'inscricoes',
      title: 'Relatório de Inscrições',
      description: 'Inscrições realizadas nos cursos',
      icon: UserCheck,
      color: 'bg-purple-500'
    },
    {
      id: 'financeiro',
      title: 'Relatório Financeiro',
      description: 'Receitas de cursos e anuidades',
      icon: DollarSign,
      color: 'bg-yellow-500'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard de Relatórios</h2>
        <p className="text-gray-600">Selecione um relatório para visualizar os dados</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {reports.map((report) => {
          const Icon = report.icon
          return (
            <div
              key={report.id}
              className={`bg-white rounded-lg shadow-md p-6 cursor-pointer transition-all hover:shadow-lg ${
                activeReport === report.id ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => setActiveReport(report.id)}
            >
              <div className="flex items-center mb-4">
                <div className={`${report.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{report.title}</h3>
              <p className="text-gray-600 text-sm">{report.description}</p>
            </div>
          )
        })}
      </div>

      {activeReport && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-gray-900">
              {reports.find(r => r.id === activeReport)?.title}
            </h3>
            <div className="flex space-x-3">
              <button className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                <Filter className="h-4 w-4 mr-2" />
                Filtros
              </button>
              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="h-4 w-4 mr-2" />
                Exportar
              </button>
            </div>
          </div>

          <div className="border rounded-lg p-4 bg-gray-50">
            <p className="text-gray-600 text-center py-8">
              Carregando dados do relatório...
            </p>
          </div>
        </div>
      )}

      {!activeReport && (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Selecione um Relatório</h3>
          <p className="text-gray-600">Clique em um dos cards acima para visualizar os dados</p>
        </div>
      )}
    </div>
  )
}
