import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email: string;
      name?: string | null;
      image?: string | null;
      role?: {
        id: string;
        name: string;
        description: string | null;
      };
    };
  }

  interface User {
    id: string;
    role?: {
      id: string;
      name: string;
      description: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role?: {
      id: string;
      name: string;
      description: string | null;
    };
  }
}
