import { useEffect, useState, type ChangeEvent, type SubmitEvent } from "react";
import api from "../../../../services/api"
import { type ServiceDetail } from "../../../../types/services"
import { ActionButton } from "../../../../components/buttons"
import "./style.css"

type modalProps = {
    service: ServiceDetail;
    closeModal: () => void;
    onSuccess: () => void;
}

export function ServiceModal({ service, closeModal, onSuccess }: modalProps) {
    const [formData, setFormData] = useState({
        name : "",
        price: "",
        duration: "",
        active : true,
    });

    useEffect(() => {
        if (service) {
            setFormData({
                name: service.name,
                price: String(service.price),
                duration: String(service.duration),
                active: service.active,
            });
        }
    }, [service]);

    function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: name === "active" ? value === "true" : value,
        }));
    }

    async function handleUpdate(event: SubmitEvent) {
        event.preventDefault();

        try {
            await api.put(`/service/${service.id}`, {
                name: formData.name,
                price: formData.price.replace(",", "."),
                duration: Number(formData.duration),
                active: formData.active,
            });

            onSuccess();
            closeModal();
        } catch (error) {
            console.error("Error updating data:", error);
        }
    }

    return (
        <div className="modal-container" onClick={closeModal}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <ActionButton className="modal-header_button" variant="dark" title="Fechar" onClick={closeModal}><i className="ti ti-x"></i></ActionButton>
                <form className="modalForm" onSubmit={handleUpdate}>
                    <div>
                        <label htmlFor="name">Tipo de serviço</label>
                        <input name="name" type="text" placeholder="Ex: Corte Masculino" value={formData.name} onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="price">Valor do serviço</label>
                        <input name="price" type="text" inputMode="decimal" placeholder="0,00" value={formData.price} onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="duration">Duração do serviço</label>
                        <input name="duration" type="text" inputMode="numeric" placeholder="Ex: 30 minutos" value={formData.duration} onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label htmlFor="active">Status</label>
                        <select
                            name="active"  value={String(formData.active)} onChange={handleChange}>
                            <option value="true">Ativo</option>
                            <option value="false">Inativo</option>
                        </select>
                    </div>
                    <button className="modal-add_button" type="submit">Adicionar</button>
                </form>
            </div>
        </div>
    )
}