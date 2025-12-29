import dayjs from 'dayjs';
import { formatMoney } from '../../utils/money';

export  function DeliverOptions({cartItem ,deliveryOptions}) {
  return (
        <div className="delivery-options">
                   <div className="delivery-options-title">Choose a delivery option:</div>
                   
                   {/* 2. Nested loop: Show all possible delivery choices for this item */}
                   {deliveryOptions.map((option) => {
                     const priceString = option.priceCents === 0 
                       ? 'FREE Shipping' 
                       : `${formatMoney(option.priceCents)} - Shipping`;
   
                     return (
                       <div key={option.id} className="delivery-option">
                         <input 
                           type="radio" 
                           checked={option.id === cartItem.deliveryOptionId}
                           className="delivery-option-input"
                           name={`delivery-option-${cartItem.productId}`}
                           readOnly // Prevent console warnings until you add onChange
                         />
                         <div>
                           <div className="delivery-option-date">
                             {dayjs(option.estimatedDeliveryTimeMS).format('dddd, MMMM D')}
                           </div>
                           <div className="delivery-option-price">{priceString}</div>
                         </div>
                       </div>
                     );
                   })}
                   {/* DELETE: All the manual <div>s with "June 21", "June 15" etc. are now gone! */}
                 </div>
  )
}
