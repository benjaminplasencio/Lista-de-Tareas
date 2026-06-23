import React, { Fragment } from "react";

export function Nota(props) {
    const { id, titulo, descripcion, importante, onEliminar } = props;
    const estiloNota = importante
        ? {}
        : { backgroundColor: "#fff384", color: "#202020" };

    return (
        <Fragment>
            <div
                className={
                    "card p-3 rounded shadow-sm " +
                    (importante ? "bg-danger text-white" : "")
                }
                style={estiloNota}
            >
                <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                        {titulo && <strong>{titulo}</strong>}
                    </div>
                    <button
                        type="button"
                        className={"btn-close " + (importante ? "btn-close-white" : "")}
                        aria-label="Eliminar nota"
                        onClick={() => onEliminar(id)}
                    ></button>
                </div>
                <p className="mb-0">{descripcion}</p>
            </div>
        </Fragment>
    );
}
