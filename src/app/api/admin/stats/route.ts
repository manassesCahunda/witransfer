import { NextResponse } from "next/server"
import { getDB } from "@/lib/db-admin"

export async function POST(request: Request) {
    try {
        const { role, companyId } = await request.json()
        const db = getDB()

        const stats: any = {
            companies: 0,
            users: 0,
            cars: 0,
            isSuperAdmin: role === "SUPER_ADMIN"
        }

        if (role === "SUPER_ADMIN") {
            stats.companies = db.companies?.length || 0
            stats.users = db.users?.length || 0
            stats.cars = db.cars?.length || 0
        } else {
            stats.users = db.users?.filter((u: any) => u.companyId === companyId).length || 0
            stats.cars = db.cars?.filter((c: any) => c.companyId === companyId).length || 0
        }

        return NextResponse.json(stats)
    } catch (error) {
        return NextResponse.json({ error: "Erro ao buscar estatísticas." }, { status: 500 })
    }
}
