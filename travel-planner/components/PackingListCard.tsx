
import React from 'react';
import type { PackingList } from '../types';
import { Briefcase, Shirt, Sparkles, Laptop, FileText } from 'lucide-react';

interface PackingListCardProps {
    packingList: PackingList;
}

const Category: React.FC<{ title: string; items: string[]; icon: React.ReactNode }> = ({ title, items, icon }) => (
    <div>
        <h4 className="font-semibold flex items-center text-gray-700 mb-2">{icon}{title}</h4>
        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
    </div>
);


export const PackingListCard: React.FC<PackingListCardProps> = ({ packingList }) => {
    return (
        <div className="bg-white p-6 rounded-xl shadow-lg h-full">
            <h2 className="text-xl font-bold mb-4 flex items-center text-gray-800">
                <Briefcase className="mr-3 text-blue-500" /> Smart Packing List
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Category title="Clothing" items={packingList.clothing} icon={<Shirt size={16} className="mr-2" />} />
                <Category title="Toiletries" items={packingList.toiletries} icon={<Sparkles size={16} className="mr-2" />} />
                <Category title="Electronics" items={packingList.electronics} icon={<Laptop size={16} className="mr-2" />} />
                <Category title="Documents" items={packingList.documents} icon={<FileText size={16} className="mr-2" />} />
            </div>
        </div>
    );
};
