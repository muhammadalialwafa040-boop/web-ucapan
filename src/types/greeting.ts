export type GreetingTheme = 'rose' | 'ocean' | 'sunset' | 'emerald' | 'dark';

export interface Greeting {
    id: string;
    user_id: string;
    slug: string;
    recipient_name: string;
    sender_name?: string;
    title: string;
    message: string;
    theme: GreetingTheme;
    image_url?: string | null;
    created_at: string;
}

export interface CreateGreetingInput {
    recipient_name: string;
    sender_name?: string;
    title: string;
    message: string;
    theme: GreetingTheme;
}