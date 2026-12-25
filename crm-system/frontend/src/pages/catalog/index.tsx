import { useEffect, useState, type SubmitEvent, type ChangeEvent } from "react";
import api from "../../services/api";
import {type ServiceDetail} from "../../types/services"
import { DataTable, type Column } from "../../components/contentTable";
import { ServiceModal } from "./components/modal";
import { ActionButton } from "../../components/buttons"
import "./style.css";

function Catalog () {
    const [services, setServices] = useState<ServiceDetail[]>([]);
    const [formData, setFormData] = useState({
        name : "",
        price: "",
        duration: "",
        active : true,
    });
    const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);
    
    async function fetchData() {
        try {
            const response = await api.get<ServiceDetail[]>("/service");
            
            console.log("DATA:", response.data);
            setServices(response.data);
            console.log("É array?", Array.isArray(response.data));
            
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };
    
    useEffect(() => {
        fetchData();
    }, []);
    
    function validateForm() {
        if(formData.name && formData.duration && formData.price && formData.active) {
            return true;
        } else {
            return false;
        }
    }
    
    async function handleSubmit(event: SubmitEvent) {
        event.preventDefault();
        
        if (!validateForm()) return;

        try {
            await api.post("/service",{
                name: formData.name,
                price: formData.price.replace(",","."),
                duration: Number(formData.duration),
                active: formData.active,
            });
            
            setFormData({name: "", price: "", duration: "", active: true}); //Resetar os valores no submit
            fetchData();
        } catch (error) {
            console.error("Error sending data:", error);
        }
    }

    async function handleDelete(id:string) {
        try {
            await api.delete(`/service/${id}`)
            setServices((prev) => prev.filter((item) => item.id !== id));
        } catch (error){
            console.error("Error deleting data:", error)
        }
    }


    function handleEvent (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const {name, value} = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: name === "active" ? value === "true" : value,
        }));
    }

    const serviceColumns:Column<ServiceDetail>[] = [
        {header: "Nome", render: (service) => service.name},
        {header: "Preço", render: (service) => `R$ ${service.price}`},
        {header: "Duração", render: (service) => `${service.duration} min`},
        {header: "Status", render: (service) => (service.active ? "Ativo" : "inativo")},
        {header: "Ações",
            render: (service) => (
                <div className="button-container">
                    <div className="delete-table">
                        <ActionButton variant="dark" title="Deletar" onClick={() => handleDelete(service.id)}><i className="ti ti-trash"></i></ActionButton>
                    </div>
                    <div className="edit-table">
                    <ActionButton variant="dark" title="Editar" onClick={() => setSelectedService(service)}><i className="ti ti-edit"></i></ActionButton>
                    </div>
                </div>
        )},
    ];
    
    return (
        <div>
            <section className="catalog">
                <h2>Novo Serviço</h2>

                <form className="catalog-form" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name">Tipo de serviço</label>
                        <input name="name" type="text" placeholder="Ex: Corte Masculino"
                            value={formData.name}
                            onChange={handleEvent}
                        />
                    </div>
                    <div>
                        <label htmlFor="price">Valor do serviço</label>
                        <input name="price" type="text" inputMode="decimal" placeholder="0,00"
                            value={formData.price}
                            onChange={handleEvent}                        />
                    </div>
                    <div>
                        <label htmlFor="duration">Duração do serviço</label>
                        <input name="duration" type="text" inputMode="numeric" placeholder="Ex: 30 minutos"
                            value={formData.duration}
                            onChange={handleEvent}
                        />
                    </div>
                    <div>
                        <label htmlFor="active">Status</label>
                        <select
                            name="active"
                            value={String(formData.active)}
                            onChange={handleEvent}
                            >
                            <option value="true">Ativo</option>
                            <option value="false">Inativo</option>
                        </select>
                    </div>
                    <button className="service-add_button" type="submit" >Adicionar</button>
                </form>
                <div className="table-section">
                    <DataTable
                        items={services}
                        columns={serviceColumns}
                        getID={(service) => service.id}
                        emptyMessage="Nenhum serviço cadastrado."
                        />
                </div>
                {selectedService &&
                    <ServiceModal
                        service={selectedService}
                        closeModal={() => setSelectedService(null)}
                        onSuccess={fetchData}/>
                    }
            </section>
        </div>
    )
}

export default Catalog;