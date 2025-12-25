import type { SelectedService } from '../types';
import { CloseIcon } from './CloseIcon';
import './Cart.css';

interface CartProps {
	selectedServices: SelectedService[];
	onRemoveService: (serviceId: string) => void;
	onClearAll: () => void;
	onPlaceOrder: () => void;
}

export const Cart = ({ selectedServices, onRemoveService, onClearAll, onPlaceOrder }: CartProps) => {
	const total = selectedServices.reduce(
		(sum, service) => sum + service.price * service.quantity,
		0
	);

	if (selectedServices.length === 0) {
		return (
			<aside className="cart cart--empty">
				<h2 className="cart__title">Итого</h2>
				<p className="cart__empty-message">Выберите услуги для добавления</p>
			</aside>
		);
	}

	return (
		<aside className="cart">
			<div className="cart__header">
				<h2 className="cart__title">Итого</h2>
				<button
					className="cart__clear-button"
					onClick={onClearAll}
					aria-label="Очистить все"
				>
					Очистить все
				</button>
			</div>
			<div className="cart__items">
				{selectedServices.map((service) => (
					<div key={service.id} className="cart-item">
						<div className="cart-item__info">
							<span className="cart-item__name">{service.name}</span>
							<span className="cart-item__quantity">× {service.quantity}</span>
						</div>
						<div className="cart-item__actions">
							<span className="cart-item__price">
								{(service.price * service.quantity).toLocaleString('ru-RU')} ₽
							</span>
						<button
							className="cart-item__remove"
							onClick={() => onRemoveService(service.id)}
							aria-label={`Удалить ${service.name}`}
						>
							<CloseIcon />
						</button>
						</div>
					</div>
				))}
			</div>
			<div className="cart__total">
				<span className="cart__total-label">Общая сумма:</span>
				<span className="cart__total-amount">{total.toLocaleString('ru-RU')} ₽</span>
			</div>
			<button
				className="cart__order-button"
				onClick={onPlaceOrder}
			>
				Оформить заказ
			</button>
		</aside>
	);
};

