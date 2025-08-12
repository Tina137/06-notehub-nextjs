import { fetchNotes } from "@/lib/api";
import NotesClient from "./Notes.client";

export default async function NotesPage(props: {
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams.page) || 1;
  const query = searchParams.q || "";

  const initialData = await fetchNotes(page, query);

  return (
    <NotesClient
      initialData={initialData}
      initialPage={page}
      initialQuery={query}
    />
  );
}
