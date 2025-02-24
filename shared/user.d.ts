export type User = {
    id: string;
    name: string | null;
    email: string | null;
    created_at: string | null;
    updated_at: string | null;
    deleted_at: string | null;
    raw_json: {
        profile_image_url: string | null;
    };
};
