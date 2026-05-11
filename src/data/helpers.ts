type GeneratedId = () => string;
export const generateId: GeneratedId = () => (
    Math.random().toString(16).slice(2) + new Date().getTime().toString(36)
);