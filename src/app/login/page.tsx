import { AuthForm } from "@/components/AuthForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Sign In — NeighborHub",
    description: "Sign in or create an account to join your community on NeighborHub.",
};

interface LoginPageProps {
    searchParams: Promise<{ redirect?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
    const params = await searchParams;

    return (
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
            <AuthForm redirectTo={params.redirect} />
        </div>
    );
}
