'use client'

import React, { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Form from '@/app/components/dealForm'

import { useGlobalContext } from '@/app/utils/globalContext';
import {
  closeModal,
  openModal,
  isNightKrasnoyarsk,
  isClientDealPage,
  isNightPopupClosedToday,
  markNightPopupClosed,
} from '@/app/utils/functions'


export default function DealModal({icons, logo_small, activeCity, connection_phone, reachGoals, site_config }){ 
    const { dealModal } = useGlobalContext()

    return(
        <div className='modal' id="dealModal">
            <div className='modal-background modal-fade' onClick={()=>closeModal('dealModal')} ></div>
            <div className='modal-content modal-fade'>
                <div className='modal-header'>
                    <span className='modal-header-title'></span>
                    <img className='modal-header-close' onClick={()=>closeModal('dealModal')} src={icons.close_icon} />
                </div>
                <div className='modal-body'>
                    <div className='dealModal-infoBlock'>
                        <img src={logo_small} />
                        <span>Подключиться прямо сейчас: <br />быстро и удобно!</span>
                    </div>
                    {(dealModal.showPhone && Number(site_config.show_phone)) ? 
                        <div className='dealModal-phoneBlock'>
                            <span className='dealModal-phoneBlock-title'>Позвоните нам по номеру <a onClick={()=>{
                                console.log(1)
                                if (window.ym) {
                                    console.log(2)
                                    console.log(reachGoals.ym_counter)
                                    console.log(reachGoals.phoneHead)
                                    window.ym(reachGoals.ym_counter, 'reachGoal', reachGoals.phoneHead); 
                                }
                            }} href={`tel:${connection_phone}`}><b>{connection_phone}</b></a></span>
                            <span className='dealModal-phoneBlock-or'>или</span>
                        </div> : ''
                    }
                    <div className='dealModal-formBlock'>
                        <span className='dealModal-formBlock-title'>{dealModal.modalName}</span>
                        <Form site_config={site_config} formName={dealModal.formName || `${dealModal.modalName} (Модальное окно)`} reachGoals={reachGoals} formId="modalForm" reachGoal={dealModal.reachGoal} activeCity={activeCity} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export function NightModal({ icons, logo_small, activeCity, reachGoals, site_config }) {
    const pathname = usePathname();

    useEffect(() => {
        function tick() {
            if (!isClientDealPage(pathname) || !isNightKrasnoyarsk() || isNightPopupClosedToday()) {
                const el = document.getElementById('nightModal');
                if (el && el.style.display === 'flex') closeModal('nightModal');
                return;
            }
            const el = document.getElementById('nightModal');
            if (el && el.style.display === 'flex') return;
            openModal('nightModal');
        }

        const start = setTimeout(tick, 400);
        const id = setInterval(tick, 30000);
        return () => {
            clearTimeout(start);
            clearInterval(id);
        };
    }, [pathname]);

    function handleClose() {
        markNightPopupClosed();
        closeModal('nightModal');
    }

    return (
        <div className='modal' id="nightModal">
            <div className='modal-background modal-fade' onClick={handleClose}></div>
            <div className='modal-content modal-fade'>
                <div className='modal-header'>
                    <span className='modal-header-title'></span>
                    <img className='modal-header-close' onClick={handleClose} src={icons.close_icon} />
                </div>
                <div className='modal-body'>
                    <div className='dealModal-infoBlock f-column'>
                        <img src={logo_small} />
                        <span>По техническим причинам вы сейчас не сможете нам позвонить, но если оставите заявку - перезвоним в течении 5ти минут. Приносим извинения за неудобства</span>
                    </div>
                    <div className='dealModal-formBlock'>
                        <span className='dealModal-formBlock-title'>Оставить заявку</span>
                        <Form
                            site_config={site_config}
                            formName="Ночной попап (колл-центр спит)"
                            reachGoals={reachGoals}
                            formId="nightModalForm"
                            reachGoal="zakazatPodkluchenie"
                            activeCity={activeCity}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
