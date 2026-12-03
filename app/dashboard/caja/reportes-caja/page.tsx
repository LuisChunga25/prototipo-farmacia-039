"use client"

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  BarChart3,
  CalendarDays,
  ClipboardList,
  FileText,
  Receipt,
  Tags,
  Wallet,
  Download,
  Activity,
  Clock3,
  ListOrdered,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Catálogo de categorías y reportes
const categoriasReportes = [
  {
    id: "recaudacion",
    nombre: "RECAUDACIÓN",
    icono: Wallet,
    reportes: [
      {
        id: "recaudacion-tipo-venta",
        nombre: "Recaudación por tipo de venta",
        descripcion:
          "Recaudación del cajero por ítem y categoría de venta.",
      },
      {
        id: "resumen-recaudacion",
        nombre: "Resumen de recaudación",
        descripcion:
          "Resumen general de los ingresos registrados en Caja.",
      },
      {
        id: "parte-diario",
        nombre: "Parte diario de recaudación",
        descripcion:
          "Detalle diario de los ingresos registrados por los cajeros.",
      },
      {
        id: "detalle-recaudacion",
        nombre: "Detalle de recaudación",
        descripcion:
          "Consulta detallada de las operaciones de recaudación.",
      },
    ],
  },
  {
    id: "boletas",
    nombre: "BOLETAS",
    icono: Receipt,
    reportes: [
      {
        id: "boletas-item",
        nombre: "Boletas por ítem",
        descripcion:
          "Consulta las boletas agrupadas según los ítems cobrados.",
      },
      {
        id: "boletas-tipo-pago",
        nombre: "Boletas por tipo de pago",
        descripcion:
          "Consulta las boletas según su modalidad o tipo de pago.",
      },
      {
        id: "boletas-grupo",
        nombre: "Boletas por grupo de recaudación",
        descripcion:
          "Consulta las boletas agrupadas por grupo de recaudación.",
      },
    ],
  },
  {
    id: "atenciones",
    nombre: "ATENCIONES",
    icono: Activity,
    reportes: [
      {
        id: "atenciones-servicio",
        nombre: "Atenciones por servicio",
        descripcion:
          "Consulta las atenciones registradas según el servicio.",
      },
    ],
  },
  {
    id: "recibos",
    nombre: "RECIBOS",
    icono: FileText,
    reportes: [
      {
        id: "recibos-ingresos",
        nombre: "Recibos de ingresos",
        descripcion:
          "Consulta los recibos de ingresos emitidos por Caja.",
      },
    ],
  },
  /*{
    id: "tarifarios",
    nombre: "TARIFARIOS",
    icono: Tags,
    reportes: [
      {
        id: "tarifario-vigente",
        nombre: "Tarifario vigente",
        descripcion:
          "Consulta los conceptos y tarifas actualmente vigentes.",
      },
    ],
  },
  {
    id: "cuentas",
    nombre: "CUENTAS",
    icono: ClipboardList,
    reportes: [
      {
        id: "estado-cuenta",
        nombre: "Estado de cuenta",
        descripcion:
          "Consulta el estado de las cuentas de los pacientes.",
      },
      {
        id: "cargos-cuenta",
        nombre: "Cargos de cuenta por ítem",
        descripcion:
          "Consulta los cargos registrados en las cuentas según cada ítem.",
      },
    ],
  },*/
];

export default function ReportesCajaPage() {
  const router = useRouter();

  // REPORTE SELECCIONADO INICIALMENTE
  const [reporteSeleccionado, setReporteSeleccionado] =
    useState("recaudacion-tipo-venta");

  // FECHAS INICIALES
  const obtenerFechaActual = () => {
    const fecha = new Date();

    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
  };

  const obtenerPrimerDiaMes = () => {
    const fecha = new Date();

    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");

    return `${anio}-${mes}-01`;
  };

  const [fechaInicio, setFechaInicio] = useState(
    obtenerPrimerDiaMes()
  );

  const [fechaFin, setFechaFin] = useState(
    obtenerFechaActual()
  );

  // FORMATO DEL REPORTE
  const [formato, setFormato] = useState("PDF");

  // FILTRO DE CAJERO
  const [cajero, setCajero] = useState("");

  // MENSAJE DE PROTOTIPO
  const [mensaje, setMensaje] = useState("");

  // BUSCAR EL REPORTE SELECCIONADO
  const categoriaSeleccionada = categoriasReportes.find(
    (categoria) =>
      categoria.reportes.some(
        (reporte) => reporte.id === reporteSeleccionado
      )
  );

  const reporteActual = categoriaSeleccionada?.reportes.find(
    (reporte) => reporte.id === reporteSeleccionado
  );

  // CAMBIAR PERIODO
  const cambiarPeriodo = (periodo: string) => {
    const hoy = new Date();
    const desde = new Date();

    switch (periodo) {
      case "hoy":
        break;

      case "ayer":
        desde.setDate(hoy.getDate() - 1);
        break;

      case "semana":
        desde.setDate(hoy.getDate() - 6);
        break;

      case "mes":
        desde.setDate(1);
        break;

      case "anio":
        desde.setMonth(0, 1);
        break;
    }

    const formatoFecha = (fecha: Date) => {
      const anio = fecha.getFullYear();
      const mes = String(fecha.getMonth() + 1).padStart(2, "0");
      const dia = String(fecha.getDate()).padStart(2, "0");

      return `${anio}-${mes}-${dia}`;
    };

    setFechaInicio(formatoFecha(desde));
    setFechaFin(formatoFecha(hoy));
    setMensaje("");
  };

  // LIMPIAR FILTROS
  const limpiarFiltros = () => {
    setFechaInicio(obtenerPrimerDiaMes());
    setFechaFin(obtenerFechaActual());
    setFormato("PDF");
    setCajero("");
    setMensaje("");
  };

  // DETERMINAR SI EL REPORTE NECESITA FILTRO DE CAJERO
  const mostrarFiltroCajero = [
    "recaudacion-tipo-venta",
    "resumen-recaudacion",
    "parte-diario",
    "detalle-recaudacion",
  ].includes(reporteSeleccionado);

  // SIMULACIÓN DE DESCARGA
  const descargarReporte = () => {
    if (fechaInicio > fechaFin) {
      setMensaje(
        "La fecha inicial no puede ser mayor que la fecha final."
      );
      return;
    }

    setMensaje(
      `Prototipo: aquí se generará el reporte "${reporteActual?.nombre}" en formato ${formato}.`
    );
  };

  return (
    <div className="container mx-auto py-6">

      {/* ENCABEZADO DEL MÓDULO */}
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant="outline"
          className="border border-gray-300 h-10 shadow-sm"
          onClick={() => router.push("/dashboard/caja")}
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Regresar
        </Button>

        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Reportes de Caja
          </h1>

          <p className="text-sm text-gray-500">
            Generación de reportes de recaudación, boletas,
            atenciones y otros procesos de Caja.
          </p>
        </div>
      </div>

      {/* CONTENIDO PRINCIPAL */}
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-4 items-start">

        {/* PANEL IZQUIERDO: CATEGORÍAS Y REPORTES */}
        <div className="border rounded-xl bg-white shadow-sm p-2">
          {categoriasReportes.map((categoria) => {
            const Icono = categoria.icono;

            return (
              <div key={categoria.id} className="mb-4">

                {/* NOMBRE DE CATEGORÍA */}
                <div className="flex items-center gap-2 px-3 py-2">
                  <Icono className="w-4 h-4 text-gray-500" />
                  <span className="text-xs font-semibold text-gray-500">
                    {categoria.nombre}
                  </span>
                </div>

                {/* REPORTES DE LA CATEGORÍA */}
                <div className="space-y-1">
                  {categoria.reportes.map((reporte) => {
                    const seleccionado =
                      reporteSeleccionado === reporte.id;

                    return (
                      <button
                        key={reporte.id}
                        type="button"
                        onClick={() => {
                          setReporteSeleccionado(reporte.id);
                          setMensaje("");
                        }}
                        className={`w-full flex items-center gap-2 text-left px-3 py-2.5 rounded-md text-sm transition-colors ${seleccionado
                          ? "bg-blue-600 text-white font-medium"
                          : "text-gray-700 hover:bg-slate-100"
                          }`}
                      >
                        <ListOrdered className="w-4 h-4 shrink-0" />
                        <span>{reporte.nombre}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* PANEL DERECHO: CONFIGURACIÓN DEL REPORTE */}
        <div className="border rounded-xl bg-white shadow-sm overflow-hidden">

          {/* ENCABEZADO DEL REPORTE */}
          <div className="border-b px-5 py-4">
            <h2 className="text-lg font-semibold text-blue-700">
              {reporteActual?.nombre}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {reporteActual?.descripcion}
            </p>
          </div>

          {/* FORMULARIO DE CONFIGURACIÓN */}
          <div className="p-5 space-y-5">

            {/* PERIODO */}
            <div>
              <Label className="font-semibold">
                Periodo <span className="text-red-500">*</span>
              </Label>
              <div className="flex flex-wrap gap-2 mt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => cambiarPeriodo("hoy")}
                >
                  Hoy
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => cambiarPeriodo("ayer")}
                >
                  Ayer
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => cambiarPeriodo("semana")}
                >
                  Esta semana
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => cambiarPeriodo("mes")}
                >
                  Este mes
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => cambiarPeriodo("anio")}
                >
                  Este año
                </Button>
              </div>
            </div>

            {/* RANGO DE FECHAS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fechaInicio">
                  Desde <span className="text-red-500">*</span>
                </Label>

                <Input
                  id="fechaInicio"
                  type="date"
                  value={fechaInicio}
                  onChange={(e) => {
                    setFechaInicio(e.target.value);
                    setMensaje("");
                  }}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fechaFin">
                  Hasta <span className="text-red-500">*</span>
                </Label>

                <Input
                  id="fechaFin"
                  type="date"
                  value={fechaFin}
                  min={fechaInicio}
                  onChange={(e) => {
                    setFechaFin(e.target.value);
                    setMensaje("");
                  }}
                />
              </div>
            </div>

            {/* FILTRO DE CAJERO */}
            {mostrarFiltroCajero && (
              <div className="max-w-md space-y-2">
                <Label htmlFor="cajero">
                  Cajero
                </Label>

                <select
                  id="cajero"
                  value={cajero}
                  onChange={(e) => setCajero(e.target.value)}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="">Todos los cajeros</option>
                  <option value="73787897">
                    73787897 - Usuario de prueba
                  </option>
                  <option value="73787898">
                    73787898 - Cajero de prueba
                  </option>
                </select>
              </div>
            )}

            {/* FORMATO */}
            <div className="max-w-md space-y-2">
              <Label htmlFor="formato">
                Formato
              </Label>

              <select
                id="formato"
                value={formato}
                onChange={(e) => setFormato(e.target.value)}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="PDF">PDF</option>
                <option value="EXCEL">Excel</option>
              </select>
            </div>

            {/* MENSAJE */}
            {mensaje && (
              <div className="rounded-md border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-800">
                {mensaje}
              </div>
            )}

            {/* BOTONES */}
            <div className="border-t pt-4 flex flex-col sm:flex-row justify-between gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={limpiarFiltros}
              >
                Limpiar filtros
              </Button>

              <Button
                type="button"
                className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
                onClick={descargarReporte}
              >
                <Download className="w-4 h-4" />
                Descargar reporte
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

