// Pilih elemen yang ingin dituju
const element = document.getElementById("flower_glass");

// Scroll dengan efek halus (smooth)
element.scrollIntoView({ 
    behavior: 'smooth', 
    block: 'center' // Mengatur posisi di tengah: 'start', 'center', 'end'
});
