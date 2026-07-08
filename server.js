import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { conexion } from "./dataBase/conexion.js";

const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(__dirname));
app.post("/api/clientes", (req, res) => {

    const {
        nombre,
        dni,
        telefono,
        sede,
        email,
        fechaNacimiento,
        plan,
        genero
    } = req.body.datos;

    const sql = `
        INSERT INTO clientes
        (
            nombre,
            dni,
            telefono,
            sede,
            email,
            fecha_nacimiento,
            plan,
            genero
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [
            nombre,
            dni,
            telefono,
            sede,
            email,
            fechaNacimiento,
            plan,
            genero
        ],
        (error) => {

            if (error) {

                console.log(error);

                return res.json({
                    ok: false,
                    mensaje: "Error al registrar cliente"
                });

            }

            res.json({
                ok: true,
                mensaje: "Cliente registrado correctamente"
            });

        }
    );

});

app.get("/api/clientes", (req, res) => {

    const sql = `
        SELECT
            c.id_cliente,
            c.nombre,
            c.genero,
            c.estado_plan,
            r.descripcion
        FROM clientes c
        LEFT JOIN rutinas r
        ON c.id_cliente = r.id_cliente
    `;

    conexion.query(sql, (error, resultados) => {

        if(error){

            console.log(error);

            return res.status(500).json({
                mensaje: "Error al obtener clientes"
            });

        }

        res.json(resultados);

    });

});

app.put("/api/clientes/:id/estado", (req, res) => {

    console.log(req.params);
    console.log(req.body);

    const { id } = req.params;
    const { estado } = req.body;

    const sql = `
        UPDATE clientes
        SET estado_plan = ?
        WHERE id_cliente = ?
    `;

    conexion.query(sql, [estado, id], (error, resultado) => {

    if(error){

        console.log(error);

        return res.json({
            ok:false,
            mensaje:"No se pudo actualizar"
        });

    }

    console.log(resultado);

    res.json({
        ok:true,
        mensaje:"Estado actualizado"
    });

});

});

app.delete("/api/clientes/:id", (req, res) => {

    const { id } = req.params;

    const sql = `
        DELETE FROM clientes
        WHERE id_cliente = ?
    `;

    conexion.query(sql, [id], (error) => {

        if(error){

            console.log(error);

            return res.json({
                ok:false
            });

        }

        res.json({
            ok:true
        });

    });

});

app.post("/api/rutinas", (req, res) => {

    const {

        idCliente,
        peso,
        altura,
        objetivo,
        nivel,
        disponibilidad,
        duracion

    } = req.body;

    const descripcion = `Peso: ${peso} kg
    Altura: ${altura} cm
    Objetivo: ${objetivo}
    Nivel: ${nivel}
    ${disponibilidad} - ${duracion}`;

    const sql = `
        INSERT INTO rutinas
        (
            id_cliente,
            peso,
            altura,
            objetivo,
            nivel,
            disponibilidad,
            duracion,
            descripcion
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [
            idCliente,
            peso,
            altura,
            objetivo,
            nivel,
            disponibilidad,
            duracion,
            descripcion
        ],
        (error) => {

            if (error) {

                console.log(error);

                return res.json({

                    ok: false,
                    mensaje: "No se pudo registrar la rutina"

                });

            }

            res.json({

                ok: true,
                mensaje: "Rutina registrada correctamente"

            });

        }

    );

});
    
app.listen(3000, () => {
    console.log("Servidor iniciado en http://localhost:3000");
});
