<?php
const AVAILABLE_SERVICES = [
    [
        'id' => 'cleaning',
        'name' => 'Home Cleaning',
        'description' => 'Deep cleaning for homes and apartments with verified professionals.',
        'price' => 2799,
    ],
    [
        'id' => 'ac-repair',
        'name' => 'AC Repair',
        'description' => 'AC maintenance, gas refill, installation and repair services.',
        'price' => 1499,
    ],
    [
        'id' => 'plumbing',
        'name' => 'Plumbing',
        'description' => 'Expert plumbing repairs, leak fixing and installation services.',
        'price' => 999,
    ],
    [
        'id' => 'carpentry',
        'name' => 'Carpentry',
        'description' => 'Furniture repair, carpentry, installations and joinery.',
        'price' => 1299,
    ],
    [
        'id' => 'salon-at-home',
        'name' => 'Salon At Home',
        'description' => 'At-home salon services for men and women.',
        'price' => 799,
    ],
];

const AVAILABLE_SLOTS = [
    '08:00 AM - 10:00 AM',
    '10:00 AM - 12:00 PM',
    '02:00 PM - 04:00 PM',
    '04:00 PM - 06:00 PM',
    '06:00 PM - 08:00 PM',
];

const TECHNICIANS = [
    'Home Cleaning' => [
        ['id' => 'tech-001', 'name' => 'Ravi Kumar', 'rating' => 4.8, 'reviews' => 156],
        ['id' => 'tech-002', 'name' => 'Priya Singh', 'rating' => 4.9, 'reviews' => 203],
    ],
    'AC Repair' => [
        ['id' => 'tech-003', 'name' => 'Aman Patel', 'rating' => 4.7, 'reviews' => 98],
        ['id' => 'tech-004', 'name' => 'Vikram Sharma', 'rating' => 4.6, 'reviews' => 142],
    ],
    'Plumbing' => [
        ['id' => 'tech-005', 'name' => 'Rahul Verma', 'rating' => 4.8, 'reviews' => 167],
    ],
    'Carpentry' => [
        ['id' => 'tech-006', 'name' => 'Suresh Kumar', 'rating' => 4.9, 'reviews' => 121],
    ],
    'Salon At Home' => [
        ['id' => 'tech-007', 'name' => 'Neha Sharma', 'rating' => 4.7, 'reviews' => 189],
    ],
];

function getServiceList(): array
{
    return AVAILABLE_SERVICES;
}

function getServicePrice(string $serviceType): int
{
    foreach (AVAILABLE_SERVICES as $service) {
        if ($service['name'] === $serviceType || $service['id'] === $serviceType) {
            return $service['price'];
        }
    }
    return 999;
}

function assignTechnician(string $serviceType): array
{
    if (isset(TECHNICIANS[$serviceType])) {
        return TECHNICIANS[$serviceType][array_rand(TECHNICIANS[$serviceType])];
    }
    return TECHNICIANS['Home Cleaning'][array_rand(TECHNICIANS['Home Cleaning'])];
}

function getAvailableSlots(): array
{
    return AVAILABLE_SLOTS;
}
