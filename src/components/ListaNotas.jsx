import React, { Fragment, useEffect, useRef, useState } from "react";
import { Nota } from "./Nota";
import { Mensaje } from "./Mensaje";
import { v4 as uuid_v4 } from "uuid";

export function ListaNotas() {
    // React hook useState: permite rastrear un estado (valor o propiedad)
    const [notas, setNotas] = useState([]);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    const CLAVE = "tareas-app-tareas";

    // React hook useEffect permite ejecutar acciones (efectos) colaterales al
    // cambio de un estado (state)

    // renderizado inicial: leer localStorage (getItem)
    useEffect(() => {
        const notasStorage = JSON.parse(localStorage.getItem(CLAVE));
        if (notasStorage) {
            setNotas((notasAnteriores) => {
                return [...notasAnteriores, ...notasStorage];
            });
        }
    }, []);

    // almacenar datos en localStorage (setItem) cuando cambia el estado
    useEffect(() => {
        localStorage.setItem(CLAVE, JSON.stringify(notas));
    }, [notas]);

    // React hook useRef: permite persistir valores entre renderizados, normalmente
    // valores mutables que provienen de la entrada de usuario
    const valorTitulo = useRef();
    const valorDescripcion = useRef();
    const valorImportante = useRef();

    const agregarNota = () => {
        const titulo = valorTitulo.current.value.trim();
        const descripcion = valorDescripcion.current.value.trim();
        const importante = valorImportante.current.checked;

        if (!descripcion) {
            setError("La descripción es obligatoria");
            setMensaje("");
            setTimeout(() => {
                setError("");
            }, 3000);
            return;
        }

        const nuevaNota = {
            id: uuid_v4(),
            titulo,
            descripcion,
            importante,
        };

        setNotas((notasAnteriores) => {
            return [...notasAnteriores, nuevaNota];
        });

        valorTitulo.current.value = "";
        valorDescripcion.current.value = "";
        valorImportante.current.checked = false;

        setMensaje("Nota agregada correctamente");
        setError("");
        setTimeout(() => {
            setMensaje("");
        }, 3000);
    };

    const eliminarNota = (id) => {
        setNotas((notasAnteriores) => {
            return notasAnteriores.filter((nota) => nota.id !== id);
        });
    };

    return (
        <Fragment>
            <div className="container my-5">
                <div className="row justify-content-center">
                    <div className="col-12 col-md-10 col-lg-10">
                        <h2 className="text-center">Lista de tareas</h2>

                        {error && <Mensaje tipo="danger" texto={error} />}
                        {mensaje && <Mensaje tipo="success" texto={mensaje} />}

                        <div className="card p-4 mb-4">
                            <div className="mb-3">
                                <div className="input-group">
                                    <input
                                        ref={valorTitulo}
                                        type="text"
                                        className="form-control"
                                        placeholder="Título (opcional)"
                                    />
                                </div>
                            </div>

                            <div className="mb-3">
                                <div className="input-group">
                                    <input
                                        ref={valorDescripcion}
                                        type="text"
                                        className="form-control"
                                        placeholder="Descripción"
                                    />
                                </div>
                            </div>

                            <div className="form-check mb-3">
                                <input
                                    ref={valorImportante}
                                    className="form-check-input"
                                    type="checkbox"
                                    id="importanteNota"
                                />
                                <label className="form-check-label" htmlFor="importanteNota">
                                    Importante
                                </label>
                            </div>

                            <button onClick={agregarNota} className="btn btn-success">
                                Agregar nota
                            </button>
                        </div>

                        <div className="row justify-content-center g-3">
                            {notas.map((nota) => (
                                <div key={nota.id} className="col-12 col-md-6 col-lg-4">
                                    <Nota
                                        id={nota.id}
                                        titulo={nota.titulo}
                                        descripcion={nota.descripcion}
                                        importante={nota.importante}
                                        onEliminar={eliminarNota}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    );
}
