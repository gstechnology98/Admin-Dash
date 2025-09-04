
// SIDEBAR TOGGLE

var sidebarOpen = false;

var sidebar = document.getElementById('asides');

function openSidebar(){
	if(!sidebarOpen){
		sidebar.classList.add('sidebar-responsive');
		sidebarOpen = true;
	}
}


function closeSidebar(){
	if(sidebarOpen){
		sidebar.classList.remove('sidebar-responsive');
		sidebarOpen = false;
	}
}






// ============= CHARTS =================

// BAR CHART

        var barChartOption = {
    series: [{
      data: [85, 73, 82, 65, 55, 45, 74, 95, 35, 53,98,100],
    }],
    chart: {
      type: 'bar',
      height: 350,
      toolbar: {
        show: false
      },
    },
    colors: [
      "#246dec", "#cc3c43", "#367952", "#f5b74f", "#4f35a1", "#8ac6e0",
      "#467fde", "#7f793e", "#64e0f7", "#206d1a", "#45ed25", "#921fea"
    ],
    plotOptions: {
      bar: {
        distributed: true,
        borderRadius: 4,
        borderRadiusApplication: 'end',
        horizontal: false,
        columnWidth: '55%',
      }
    },
    dataLabels: {
      enabled: false
    },
    legend: {
      show: false
    },
    xaxis: {
      categories: [
        'Laptop', 'Personal Computer', 'Mobile', 'Clothes', 'Headphones',
        'Microphone', 'Camera', 'KeyBoards', 'Monitors', 'Mouse', 'Pendrive', 'Smart Phone'
      ],
    },
    yaxis: {
      title: {
        text: "Counts"
      }
    }
  };

  var chart = new ApexCharts(document.querySelector("#bar-chart"), barChartOption);
  chart.render();
      
// Area Chart


 var areaChartoptions = {
      series: [{
        name: 'Purchase Orders',
        data: [54, 40, 200, 80, 140, 45, 89, 120, 75, 90, 50, 60]
      },{
        name: 'Sales Orders',
        data: [125, 45, 75, 150, 40, 90, 95, 85, 115, 55, 105, 70]
      }],
      chart: {
        height: 350,
        type: 'area',
        toolbar: {
          show: false
        },
      },
      stroke: {
        curve: 'smooth'
      }, 
      colors: ["#403e1a", "#246dce"],
      dataLabels: {
        enabled: false
      },
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'],
      markers: {
        size: 0
      },
      yaxis: [
        {
          title: {
            text: "Purchase Orders"
          },
        },
        {
          opposite: true,
          title: {
            text: 'Sales Orders',
          },
        },
      ],
      tooltip: {
        shared: true,
        intersect: false
      },
    };

    var chartArea = new ApexCharts(document.querySelector("#area-chart"), areaChartoptions);
    chartArea.render();



    
// Theme Cgange Js
const themeBtn = document.querySelector('.theme-btn');
const lightIcon = themeBtn.querySelector('span:first-child');
const darkIcon = themeBtn.querySelector('span:last-child');

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
    lightIcon.classList.remove('active');
    darkIcon.classList.add('active');
}

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    lightIcon.classList.toggle('active');
    darkIcon.classList.toggle('active');

    // Save preference
    if (document.body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});

