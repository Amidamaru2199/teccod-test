import type { Service } from '../types';
import { ServiceItem } from './ServiceItem';
import './ServiceList.css';

interface ServiceListProps {
	services: Service[];
	onAddService: (service: Service) => void;
}

export const ServiceList = ({ services, onAddService }: ServiceListProps) => {
	return (
		<section className="service-list">
			<div className="service-list__items">
				{services.map((service) => (
					<ServiceItem
						key={service.id}
						service={service}
						onAdd={onAddService}
					/>
				))}
			</div>
		</section>
	);
};

