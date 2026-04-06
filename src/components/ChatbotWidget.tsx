'use client';

import { useState } from 'react';

export default function ChatbotWidget() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleChat = () => setIsOpen((prev) => !prev);

    return null;
}
