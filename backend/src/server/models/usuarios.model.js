/* eslint-disable camelcase */
const db = require('../database/db_connect.js')
const bcrypt = require('bcrypt')

// Función para registrar usuarios con contraseña encriptada
const register = async ({ nombre, apellido, email, pass, rol }) => {
  try {
    if (!nombre || !apellido || !email || !pass || !rol) {
      throw new Error('Todos los campos son obligatorios')
    }

    console.log('🔹 Registrando usuario:', { nombre, apellido, email, rol })

    const hashedPassword = await bcrypt.hash(pass.trim(), 10)

    const result = await db(
      'INSERT INTO clientes (nombre, apellido, email, pass, rol) VALUES ($1, $2, $3, $4, $5) RETURNING id_cliente AS usuario_id, nombre, apellido, email, rol;',
      [nombre.trim(), apellido.trim(), email.trim(), hashedPassword, rol.trim()]
    )

    if (!result || result.length === 0) {
      throw new Error('No se pudo registrar el usuario')
    }

    console.log('✅ Usuario registrado con éxito:', result[0])
    return result[0]
  } catch (error) {
    console.error('❌ Error en register:', error.message)
    throw new Error(error.message)
  }
}

// Función para login con verificación de contraseña encriptada
const login = async ({ email, password }) => {
  try {
    if (!email || !password) {
      throw new Error('Email y contraseña son obligatorios')
    }

    email = email.trim()
    password = password.trim()

    console.log('🔍 Iniciando sesión con:', { email })
    const user = await db(
      'SELECT id_cliente AS usuario_id, nombre, apellido, email, pass, rol FROM clientes WHERE email = $1;',
      [email]
    )

    if (!user || user.length === 0) {
      throw new Error('Usuario no encontrado')
    }

    const storedPassword = user[0].pass
    if (!storedPassword) {
      throw new Error('Contraseña no encontrada en la base de datos')
    }

    const isHashedPassword = /^\$2[aby]\$/.test(storedPassword)
    const isMatch = isHashedPassword
      ? await bcrypt.compare(password, storedPassword)
      : password === storedPassword
    if (!isMatch) {
      throw new Error('Credenciales inválidas')
    }

    if (!isHashedPassword) {
      const hashedPassword = await bcrypt.hash(password, 10)
      await db('UPDATE clientes SET pass = $1 WHERE id_cliente = $2;', [hashedPassword, user[0].usuario_id])
    }

    console.log('✅ Usuario autenticado correctamente:', {
      usuario_id: user[0].usuario_id,
      nombre: user[0].nombre,
      apellido: user[0].apellido,
      email: user[0].email,
      rol: user[0].rol
    })

    return {
      usuario_id: user[0].usuario_id,
      nombre: user[0].nombre,
      apellido: user[0].apellido,
      email: user[0].email,
      rol: user[0].rol
    }
  } catch (error) {
    console.error('❌ Error en login:', error.message)
    throw new Error(error.message)
  }
}

// Obtener usuario por ID
const getUserById = async (usuario_id) => {
  try {
    const result = await db(
      'SELECT id_cliente AS usuario_id, nombre, apellido, email, rol FROM clientes WHERE id_cliente = $1;',
      [usuario_id]
    )
    return result.length > 0 ? result[0] : null
  } catch (error) {
    console.error('❌ Error en getUserById:', error.message)
    throw new Error('Error al obtener el usuario')
  }
}

// Obtener todos los usuarios (Admin)
const getAllUsers = async () => {
  try {
    return await db('SELECT id_cliente AS usuario_id, nombre, apellido, email, rol FROM clientes;')
  } catch (error) {
    console.error('❌ Error en getAllUsers:', error.message)
    throw new Error('Error al obtener la lista de usuarios')
  }
}

// Actualizar usuario por ID
const updateUser = async (usuario_id, { nombre, apellido, email, pass, rol }) => {
  try {
    if (!usuario_id) {
      throw new Error('ID de usuario es obligatorio')
    }

    let query = 'UPDATE clientes SET nombre = $1, apellido = $2, email = $3, rol = $4'
    const values = [nombre.trim(), apellido.trim(), email.trim(), rol.trim()]

    if (pass) {
      const hashedPassword = await bcrypt.hash(pass.trim(), 10)
      query += ', pass = $5 WHERE id_cliente = $6 RETURNING id_cliente AS usuario_id, nombre, apellido, email, rol;'
      values.push(hashedPassword, usuario_id)
    } else {
      query += ' WHERE id_cliente = $5 RETURNING id_cliente AS usuario_id, nombre, apellido, email, rol;'
      values.push(usuario_id)
    }

    const result = await db(query, values)
    return result.length > 0 ? result[0] : null
  } catch (error) {
    console.error('❌ Error en updateUser:', error.message)
    throw new Error('Error al actualizar el usuario')
  }
}

// Eliminar usuario por ID
const deleteUser = async (usuario_id) => {
  try {
    const result = await db('DELETE FROM clientes WHERE id_cliente = $1 RETURNING id_cliente AS usuario_id;', [usuario_id])
    return result.length > 0 ? result[0] : null
  } catch (error) {
    console.error('❌ Error en deleteUser:', error.message)
    throw new Error('Error al eliminar el usuario')
  }
}

module.exports = {
  register,
  login,
  getUserById,
  getAllUsers,
  updateUser,
  deleteUser
}
