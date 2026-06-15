import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function PresupuestoViaje() {

    const [destino, setDestino] = useState("");
    const [personas, setPersonas] = useState("");
    const [dias, setDias] = useState("");
    const [presupuestoDiario, setPresupuestoDiario] = useState("");

    const costoTotal =
        Number(personas) *
        Number(dias) *
        Number(presupuestoDiario);

    let claseAlerta = "secondary";
    let mensaje = "Viaje Accesible";

    if (costoTotal > 1500000) {
        claseAlerta = "danger";
        mensaje = "Presupuesto Elevado";
    } else if (costoTotal >= 800000) {
        claseAlerta = "warning";
        mensaje = "Presupuesto Moderado";
    }

    return (
        <div className="container mt-4">
            <h2>Simulador de Presupuesto de Viaje</h2>

            <input
                type="text"
                placeholder="Destino"
                className="form-control mb-2"
                value={destino}
                onChange={(e) => setDestino(e.target.value)}
            />

            <input
                type="number"
                placeholder="Número de Personas"
                className="form-control mb-2"
                value={personas}
                onChange={(e) => setPersonas(e.target.value)}
            />

            <input
                type="number"
                placeholder="Días de Estadía"
                className="form-control mb-2"
                value={dias}
                onChange={(e) => setDias(e.target.value)}
            />

            <input
                type="number"
                placeholder="Presupuesto Diario por Persona"
                className="form-control mb-2"
                value={presupuestoDiario}
                onChange={(e) => setPresupuestoDiario(e.target.value)}
            />

            <div className={`alert alert-${claseAlerta}`}>
                <p>
                    <strong>Destino:</strong> {destino}
                </p>

                <p className={`text-${claseAlerta}`}>
                    <strong>Costo Total:</strong> $
                    {costoTotal.toLocaleString("es-CL")}
                </p>

                <p className={`text-${claseAlerta}`}>
                    <strong>Estado:</strong> {mensaje}
                </p>
            </div>
        </div>
    );
}

export default PresupuestoViaje;