import { useState } from "react";

export const useConfirmation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [config, setConfig] = useState({
    title: '',
    message: '',
    confirmText: 'Confirmar',
    cancelText: 'Cancelar',
    variant: 'danger',
    loading: false,
    onConfirm: async () => { }
  });

  const confirm = ({
    title = 'Confirmar ação',
    message = 'Tem certeza que deseja continuar?',
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    variant = 'danger',
    loading = false,
    onConfirm = async () => { }
  }) => {
    setConfig({ title, message, confirmText, cancelText, variant, loading, onConfirm });
    setIsOpen(true);
  };

  const handleConfirm = async () => {
    setConfig(prev => ({ ...prev, loading: true }));
    await config.onConfirm();
    setIsOpen(false);
  };

  const handleCancel = () => {
    setIsOpen(false);
  };

  return {
    isOpen,
    confirm,
    handleConfirm,
    handleCancel,
    config
  };
};