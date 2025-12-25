import { useState, useEffect } from 'react';
import type { Service, SelectedService } from './types';
import { ServiceList } from './components/ServiceList';
import { Cart } from './components/Cart';
import './App.css';

const MOCK_SERVICES: Service[] = [
	{ id: '1', name: 'Дополнительный багаж (10 кг)', price: 2500 },
	{ id: '2', name: 'Дополнительный багаж (20 кг)', price: 4500 },
	{ id: '3', name: 'Приоритетная посадка', price: 1500 },
	{ id: '4', name: 'Выбор места у окна', price: 800 },
	{ id: '5', name: 'Выбор места у прохода', price: 800 },
	{ id: '6', name: 'Питание на борту (бизнес-ланч)', price: 1200 },
	{ id: '7', name: 'Страхование багажа', price: 900 },
	{ id: '8', name: 'Wi-Fi на борту', price: 500 },
];

const STORAGE_KEY = 'selectedServices';

function App() {
	const [selectedServices, setSelectedServices] = useState<SelectedService[]>(() => {
		const stored = localStorage.getItem(STORAGE_KEY);
		return stored ? (JSON.parse(stored) as SelectedService[]) : [];
	});

	useEffect(() => {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedServices));
	}, [selectedServices]);

	const handleAddService = (service: Service) => {
		setSelectedServices((prev) => {
			const existingService = prev.find((item) => item.id === service.id);

			if (existingService) {
				return prev.map((item) =>
					item.id === service.id
						? { ...item, quantity: item.quantity + 1 }
						: item
				);
			}

			return [...prev, { ...service, quantity: 1 }];
		});
	};

	const handleRemoveService = (serviceId: string) => {
		setSelectedServices((prev) => {
			const service = prev.find((item) => item.id === serviceId);

			if (service && service.quantity > 1) {
				return prev.map((item) =>
					item.id === serviceId
						? { ...item, quantity: item.quantity - 1 }
						: item
				);
			}

			return prev.filter((item) => item.id !== serviceId);
		});
	};

	const handleClearAll = () => {
		setSelectedServices([]);
	};

	const handlePlaceOrder = () => {
		alert('Заказ оформлен!');
	};

	return (
		<div className="app">
			<header className="app__header">
				<h1 className="app__title">Дополнительные услуги</h1>
			</header>
			<main className="app__main">
				<ServiceList services={MOCK_SERVICES} onAddService={handleAddService} />
				<Cart
					selectedServices={selectedServices}
					onRemoveService={handleRemoveService}
					onClearAll={handleClearAll}
					onPlaceOrder={handlePlaceOrder}
				/>
			</main>
		</div>
	);
}

export default App;
