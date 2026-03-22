import { useAuth } from "../context/authContext";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, Message, Button, Input, Label } from "../components/ui";
import { loginSchema } from "../schemas/auth";

export function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const { signin, errors: loginErrors, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const onSubmit = (data) => signin(data);

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/tasks");
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-[calc(100vh-100px)] flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black px-4">
      <Card className="w-full max-w-md p-8 bg-gray-900/70 backdrop-blur-md border border-gray-800 rounded-2xl shadow-2xl shadow-black/50">
        {/* Título */}
        <h1 className="text-3xl font-bold text-center text-white mb-8">
          Iniciar Sesión
        </h1>

        {/* Errores globales del backend */}
        {loginErrors.length > 0 && (
          <div className="mb-6 space-y-2">
            {loginErrors.map((error, i) => (
              <Message message={error} key={i} />
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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

          {/* Botón */}
          <Button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-lg transition transform hover:scale-[1.02] shadow-md shadow-indigo-900/30 mt-2"
          >
            Iniciar Sesión
          </Button>
        </form>

        {/* Link a registro */}
        <p className="mt-8 text-center text-gray-400 text-sm">
          ¿Aún no tienes cuenta?{" "}
          <Link
            to="/register"
            className="text-indigo-400 hover:text-indigo-300 font-medium transition"
          >
            Regístrate aquí
          </Link>
        </p>
      </Card>
    </div>
  );
}