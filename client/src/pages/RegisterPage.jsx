import { useEffect } from "react";
import { useAuth } from "../context/authContext";
import { Link, useNavigate } from "react-router-dom";
import { Card, Message, Button, Input, Label } from "../components/ui";
import { useForm } from "react-hook-form";
import { registerSchema } from "../schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";

function Register() {
  const { signup, errors: registerErrors, isAuthenticated } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });
  const navigate = useNavigate();

  const onSubmit = async (value) => {
    await signup(value);
  };

  useEffect(() => {
    if (isAuthenticated) navigate("/tasks");
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-[calc(100vh-100px)] flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black px-4">
      <Card className="w-full max-w-md p-8 bg-gray-900/70 backdrop-blur-md border border-gray-800 rounded-2xl shadow-2xl shadow-black/50">
        {/* Título */}
        <h1 className="text-3xl font-bold text-center text-white mb-8">
          Crear Cuenta
        </h1>

        {/* Errores globales del backend */}
        {registerErrors.length > 0 && (
          <div className="mb-6 space-y-2">
            {registerErrors.map((error, i) => (
              <Message message={error} key={i} />
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Username */}
          <div>
            <Label htmlFor="username" className="text-gray-300 mb-2 block">
              Nombre de usuario
            </Label>
            <Input
              id="username"
              type="text"
              placeholder="Tu nombre o alias"
              className="w-full bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
              {...register("username")}
              autoFocus
            />
            {errors.username && (
              <p className="mt-1 text-sm text-red-400">{errors.username.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email" className="text-gray-300 mb-2 block">
              Correo electrónico
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="tuemail@ejemplo.com"
              className="w-full bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <Label htmlFor="password" className="text-gray-300 mb-2 block">
              Contraseña
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              className="w-full bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
              {...register("password")}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-400">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <Label htmlFor="confirmPassword" className="text-gray-300 mb-2 block">
              Confirmar contraseña
            </Label>
            <Input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              className="w-full bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-indigo-500 focus:ring-indigo-500"
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-400">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Botón */}
          <Button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition transform hover:scale-[1.02] shadow-md shadow-indigo-900/30 mt-4"
          >
            Registrarse
          </Button>
        </form>

        {/* Link a login */}
        <p className="mt-8 text-center text-gray-400 text-sm">
          ¿Ya tienes una cuenta?{" "}
          <Link
            to="/login"
            className="text-indigo-400 hover:text-indigo-300 font-medium transition"
          >
            Inicia sesión aquí
          </Link>
        </p>
      </Card>
    </div>
  );
}

export default Register;