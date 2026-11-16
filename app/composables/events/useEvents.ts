import type { Event } from "~/shared/types/event";
import type { DataPage } from "~/shared/types/pages";

export const useEvents = () => {
    const { callWithTokenAuthorization } = useApi();

    const events = useState<DataPage<Event>>("events");
    const pending = ref<boolean>(false);

    const setEvents = async () => {
        pending.value = true;

        try {
            const data = await callWithTokenAuthorization<DataPage<Event>>("api/events", {
                method: "GET"
            });

            console.log(data);

            events.value = data;
        } catch (error) {
            console.error(error);
        }
        finally{
            pending.value = false;
        }
    }

    return { events, pending, setEvents };
}