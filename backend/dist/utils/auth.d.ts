export declare const hashPassword: (password: string) => Promise<string>;
export declare const comparePassword: (password: string, hash: string) => Promise<boolean>;
export declare const generateToken: (userId: string) => string;
export declare const verifyToken: (token: string) => {
    userId: string;
};
export declare const generateResetToken: () => string;
export declare const formatRupiah: (amount: number) => string;
//# sourceMappingURL=auth.d.ts.map