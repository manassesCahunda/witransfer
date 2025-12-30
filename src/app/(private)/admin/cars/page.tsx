"use client"

import { useEffect, useState } from "react"
import {
    Car,
    Plus,
    Search,
    MoreHorizontal,
    Trash2,
    Edit,
    Eye,
    Loader2,
    Fuel,
    Users,
    Settings2,
    CheckCircle2,
    XCircle,
    Info,
    ImageIcon,
    MapPin,
    Briefcase
} from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { getCarsAction, saveCarAction } from "../../actions"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "sonner"

export default function FleetCarsPage() {
    const [cars, setCars] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [searchTerm, setSearchTerm] = useState("")

    // Form state
    const [formData, setFormData] = useState({
        name: "",
        type: "medio",
        price: "",
        seats: "5",
        transmission: "automatico",
        image: "",
        serviceTypes: [] as string[]
    })

    const fetchCars = async () => {
        setLoading(true)
        try {
            const result = await getCarsAction()
            if (result.success) {
                setCars(result.data)
            }
        } catch (error) {
            toast.error("Erro ao carregar frota.")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchCars()
    }, [])

    const toggleServiceType = (type: string) => {
        setFormData(prev => ({
            ...prev,
            serviceTypes: prev.serviceTypes.includes(type)
                ? prev.serviceTypes.filter(t => t !== type)
                : [...prev.serviceTypes, type]
        }))
    }

    const handleSaveCar = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!formData.name || !formData.price || formData.serviceTypes.length === 0) {
            toast.error("Preencha o nome, preço e pelo menos um tipo de serviço.")
            return
        }

        setIsSaving(true)
        try {
            const result = await saveCarAction({
                ...formData,
                price: Number(formData.price),
                seats: Number(formData.seats)
            })

            if (result.success) {
                toast.success("Veículo salvo na frota com sucesso!")
                setIsCreateModalOpen(false)
                setFormData({ name: "", type: "medio", price: "", seats: "5", transmission: "automatico", image: "", serviceTypes: [] })
                fetchCars()
            } else {
                toast.error(result.error || "Erro ao salvar veículo.")
            }
        } catch (error) {
            toast.error("Erro inesperado.")
        } finally {
            setIsSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="h-96 flex flex-col items-center justify-center text-slate-500 gap-4">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="font-medium animate-pulse">Consultando status da frota...</p>
            </div>
        )
    }

    return (
        <div className="space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Frota de Veículos</h1>
                    <p className="text-slate-500 mt-1">Gerencie os veículos disponíveis para aluguel e transferências.</p>
                </div>

                <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
                    <DialogTrigger asChild>
                        <Button className="rounded-xl h-11 px-6 font-bold shadow-lg shadow-primary/20 bg-primary text-white">
                            <Plus className="w-4 h-4 mr-2" /> Novo Veículo
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-xl">
                        <form onSubmit={handleSaveCar}>
                            <DialogHeader>
                                <DialogTitle className="text-2xl font-black">Adicionar à Frota</DialogTitle>
                                <DialogDescription>
                                    Defina as especificações técnicas, preços e modalidades de serviço para este veículo.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid grid-cols-2 gap-4 py-6">
                                <div className="space-y-2 col-span-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Modelo / Nome</label>
                                    <Input
                                        placeholder="Ex: Toyota Corolla Luxury"
                                        className="h-11 rounded-xl"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        disabled={isSaving}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Categoria Class</label>
                                    <Select
                                        value={formData.type}
                                        onValueChange={(v) => setFormData({ ...formData, type: v })}
                                        disabled={isSaving}
                                    >
                                        <SelectTrigger className="h-11 rounded-xl">
                                            <SelectValue placeholder="Categoria" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pequeno">Pequeno (Econômico)</SelectItem>
                                            <SelectItem value="medio">Médio (Standard)</SelectItem>
                                            <SelectItem value="luxo">Premium / Luxo</SelectItem>
                                            <SelectItem value="suv">SUV / 4x4</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Preço Base (AOA/Dia)</label>
                                    <Input
                                        type="number"
                                        placeholder="Ex: 85000"
                                        className="h-11 rounded-xl"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        disabled={isSaving}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Transmissão</label>
                                    <Select
                                        value={formData.transmission}
                                        onValueChange={(v) => setFormData({ ...formData, transmission: v })}
                                        disabled={isSaving}
                                    >
                                        <SelectTrigger className="h-11 rounded-xl">
                                            <SelectValue placeholder="Tipo" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="manual">Manual</SelectItem>
                                            <SelectItem value="automatico">Automático</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Lugares</label>
                                    <Select
                                        value={formData.seats}
                                        onValueChange={(v) => setFormData({ ...formData, seats: v })}
                                        disabled={isSaving}
                                    >
                                        <SelectTrigger className="h-11 rounded-xl">
                                            <SelectValue placeholder="Assentos" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="2">2 Lugares</SelectItem>
                                            <SelectItem value="4">4 Lugares</SelectItem>
                                            <SelectItem value="5">5 Lugares</SelectItem>
                                            <SelectItem value="7">7 Lugares</SelectItem>
                                            <SelectItem value="9">9+ Lugares</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-2 col-span-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">URL da Imagem</label>
                                    <div className="relative">
                                        <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                                        <Input
                                            placeholder="https://..."
                                            className="h-11 rounded-xl pl-10"
                                            value={formData.image}
                                            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                            disabled={isSaving}
                                        />
                                    </div>
                                </div>

                                <div className="col-span-2 pt-2">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-3 block">Tipo de Serviço Disponível</label>
                                    <div className="flex gap-6">
                                        <div className="flex items-center space-x-2">
                                            <Checkbox
                                                id="rental"
                                                checked={formData.serviceTypes.includes("rental")}
                                                onCheckedChange={() => toggleServiceType("rental")}
                                            />
                                            <label htmlFor="rental" className="text-sm font-medium leading-none cursor-pointer">Aluguer (Rent-a-car)</label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Checkbox
                                                id="transfer"
                                                checked={formData.serviceTypes.includes("transfer")}
                                                onCheckedChange={() => toggleServiceType("transfer")}
                                            />
                                            <label htmlFor="transfer" className="text-sm font-medium leading-none cursor-pointer">Viagens (Transfers)</label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <DialogFooter>
                                <Button
                                    type="submit"
                                    className="w-full h-12 rounded-xl bg-primary text-white font-bold"
                                    disabled={isSaving}
                                >
                                    {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : "Incorporar à Frota"}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
                <CardHeader className="p-8 pb-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <Input
                            placeholder="Buscar por modelo ou ID..."
                            className="pl-10 h-10 bg-slate-50 border-none rounded-xl"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader className="bg-slate-50/50">
                            <TableRow className="border-slate-100 h-14">
                                <TableHead className="font-bold text-slate-400 uppercase tracking-widest text-[10px] pl-8">Veículo</TableHead>
                                <TableHead className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">Categoria / Info</TableHead>
                                <TableHead className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">Preço / Status</TableHead>
                                <TableHead className="font-bold text-slate-400 uppercase tracking-widest text-[10px]">Modo Serviço</TableHead>
                                <TableHead className="text-right pr-8"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {cars.filter(car =>
                                car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                car.id.toString().includes(searchTerm)
                            ).length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center py-20 text-slate-400">
                                        Frota vazia. Adicione seu primeiro veículo.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                cars.filter(car =>
                                    car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                    car.id.toString().includes(searchTerm)
                                ).map((car) => (
                                    <TableRow key={car.id} className="border-slate-50 hover:bg-slate-50/20 transition-colors h-24 group">
                                        <TableCell className="pl-8">
                                            <div className="flex items-center gap-4">
                                                <div className="w-20 h-14 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-100">
                                                    {car.image ? (
                                                        <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <Car className="w-full h-full p-2 text-slate-300" />
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-slate-900 leading-none">{car.name}</p>
                                                    <p className="text-[10px] text-slate-400 mt-1.5 font-mono uppercase">ID: {car.id}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="space-y-1.5">
                                                <Badge variant="outline" className="bg-white border-slate-100 text-[10px] font-bold text-slate-500 uppercase">
                                                    {car.type}
                                                </Badge>
                                                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase">
                                                    <Users className="w-3 h-3" /> {car.seats} Lugares
                                                    <span className="w-1 h-1 bg-slate-200 rounded-full" />
                                                    <Settings2 className="w-3 h-3" /> {car.transmission}
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="space-y-1.5">
                                                <p className="text-sm font-black text-primary">{Number(car.price).toLocaleString()} AOA</p>
                                                <div className="flex items-center gap-1">
                                                    <div className={cn("w-1.5 h-1.5 rounded-full", car.status === "active" ? "bg-green-500 shadow-sm shadow-green-200" : "bg-slate-300")}></div>
                                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                                                        {car.status === "active" ? "Operacional" : "Indisponível"}
                                                    </span>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-wrap gap-1 max-w-[150px]">
                                                {car.serviceTypes?.includes("rental") && (
                                                    <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-[9px] font-black uppercase flex items-center gap-1">
                                                        <Briefcase className="w-2.5 h-2.5" /> Rent
                                                    </span>
                                                )}
                                                {car.serviceTypes?.includes("transfer") && (
                                                    <span className="px-2 py-0.5 bg-purple-50 text-purple-600 rounded-md text-[9px] font-black uppercase flex items-center gap-1">
                                                        <MapPin className="w-2.5 h-2.5" /> Trip
                                                    </span>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right pr-8">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="text-slate-400 hover:bg-slate-50 rounded-lg">
                                                        <MoreHorizontal className="w-4 h-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end" className="w-40 rounded-xl">
                                                    <DropdownMenuItem className="gap-2 cursor-pointer font-medium">
                                                        <Edit className="w-4 h-4" /> Editar
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem className="gap-2 cursor-pointer font-medium">
                                                        <Eye className="w-4 h-4" /> Ver Logs
                                                    </DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem className="gap-2 cursor-pointer font-medium text-red-600 focus:text-red-600 focus:bg-red-50">
                                                        <Trash2 className="w-4 h-4" /> Desativar
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
