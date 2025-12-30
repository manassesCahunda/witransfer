"use client"

import { useEffect, useState } from "react"
import {
    Building2,
    Users,
    Activity,
    Calendar,
    Car
} from "lucide-react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { getDashboardStatsAction } from "../actions"

export default function AdminDashboard() {
    const [stats, setStats] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Usando Server Action com padrão Wrapper
                const result = await getDashboardStatsAction()
                if (result.success) {
                    setStats(result.data)
                }
            } catch (error) {
                console.error("Erro ao carregar stats", error)
            } finally {
                setLoading(false)
            }
        }
        fetchStats()
    }, [])

    if (loading) {
        return <div className="p-8 text-slate-500 animate-pulse">Carregando painel...</div>
    }

    if (!stats) {
        return <div className="p-8 text-red-500">Erro ao carregar dados do painel.</div>
    }

    const statCards = [
        { label: "Veículos", value: stats.cars, icon: Car, color: "blue", show: true },
        { label: "Usuários", value: stats.users, icon: Users, color: "green", show: true },
        { label: "Empresas Parceiras", value: stats.companies, icon: Building2, color: "purple", show: stats.isSuperAdmin },
        { label: "Status Sistema", value: "Online", icon: Activity, color: "green", show: true },
    ].filter(s => s.show)

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Painel Administrativo</h1>
                    <p className="text-slate-500 mt-1">
                        {stats.isSuperAdmin ? "Resumo global do ecossistema WiTransfer." : "Gestão da sua frota e equipe."}
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="rounded-xl h-11 border-slate-200 bg-white font-bold">
                        <Calendar className="w-4 h-4 mr-2" /> {new Date().toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })}
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <Card className="border-none shadow-sm rounded-3xl overflow-hidden group">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={cn(
                                        "w-12 h-12 rounded-2xl flex items-center justify-center",
                                        stat.color === "blue" && "bg-blue-50 text-blue-600",
                                        stat.color === "green" && "bg-green-50 text-green-600",
                                        stat.color === "purple" && "bg-purple-50 text-purple-600",
                                    )}>
                                        <stat.icon className="w-6 h-6" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black text-slate-900 tabular-nums tracking-tighter">{stat.value}</h3>
                                    <p className="text-sm font-medium text-slate-500 mt-1">{stat.label}</p>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-none shadow-sm rounded-3xl bg-white p-8">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle>Visão Geral</CardTitle>
                        <CardDescription>O sistema está consumindo dados reais filtrados via Action Wrapper.</CardDescription>
                    </CardHeader>
                    <div className="h-64 flex items-center justify-center border-2 border-dashed border-slate-100 rounded-3xl text-slate-400 font-medium">
                        Gráficos Dinâmicos em breve
                    </div>
                </Card>

                <Card className="border-none shadow-sm rounded-3xl bg-white p-8">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle>Atividades Recentes</CardTitle>
                    </CardHeader>
                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center">
                                <Activity className="w-5 h-5 text-slate-400" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-900">Sessão Segura</p>
                                <p className="text-xs text-slate-500">Acessando via Wrapper Middleware.</p>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    )
}
