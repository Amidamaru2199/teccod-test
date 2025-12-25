import type { Service } from '../types';
import './ServiceItem.css';

interface ServiceItemProps {
	service: Service;
	onAdd: (service: Service) => void;
}

export const ServiceItem = ({ service, onAdd }: ServiceItemProps) => {
	return (
		<div className="service-item">
			<div className="service-item__info">
				<h3 className="service-item__name">{service.name}</h3>
				<p className="service-item__price">{service.price.toLocaleString('ru-RU')} ₽</p>
			</div>
			<button
				className="service-item__button"
				onClick={() => onAdd(service)}
				aria-label={`Добавить ${service.name}`}
			>
				Добавить
			</button>
		</div>
	);
};

