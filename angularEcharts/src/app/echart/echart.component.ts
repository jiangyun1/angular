import { Component, OnInit } from '@angular/core';
import * as echarts from 'echarts';
import { Data1 } from '../data';
import { DataService } from '../data.service'

@Component({
  selector: 'app-echart',
  templateUrl: './echart.component.html',
  styleUrls: ['./echart.component.css']
})
export class EchartComponent implements OnInit {

  // 保存服务器端返回的数据
  private data!: Data1[];
  // 饼图的数据
  private figure1 = [];
  // 柱状图和折线图的数据
  private figure2 = [];
  private line = [];


  // 总数据
  private totalData: any = [];
  constructor(
    private dataService: DataService
  ) { }

  ngOnInit() {

    this.initFigure2();

  }





  initFigure2() {
    var chartDom2 = document.getElementById('figure2');
    var myChart2 = echarts.init(chartDom2!);
    let color = ['#da0d68', '#da1d23', '#ebb40f'];
    let data = [
      {
        name: '373.5MB',
        value: 4,
        children: [
          {
            name: '/home/grand/build/name',
            value: 1,
            children: [
              {
                name: '/home/grand/build/name1',
                value: 1,
                children: [
                  {
                    name: '/home/grand/build/name2',
                    value: 1,
                  },
                ],
              },
            ],
          },
          {
            name: '/home/grand/build/name3',
            value: 1,
            children: [
              {
                name: '/home/grand/build/name4',
                value: 0.7,
                children: [
                  {
                    name: '/home/grand/build/name5',
                    value: 0.7,
                    children: [
                      {
                        name: '/home/grand/build/name6',
                        value: 0.35,
                        children: [
                          {
                            name: '/home/grand/build/name7',
                            value: 0.35,
                          },
                        ],
                      },
                      {
                        name: '/home/grand/build/name8',
                        value: 0.35,
                        children: [
                          {
                            name: '/home/grand/build/name9',
                            value: 0.35,
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                name: '/home/grand/build/name10',
                value: 0.3,
                children: [
                  {
                    name: '/home/grand/build/name11',
                    value: 0.3,
                    children: [
                      {
                        name: '/home/grand/build/name12',
                        value: 0.3,
                        children: [
                          {
                            name: '/home/grand/build/name13',
                            value: 0.3,
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            name: '/home/grand/build/name14',
            value: 1,
            children: [
              {
                name: '/home/grand/build/name15',
                value: 1,
                children: [
                  {
                    name: '/home/grand/build/name16',
                    value: 0.5,

                  },
                  {
                    name: '/home/grand/build/name17',
                    value: 0.5,
                  },
                ],
              },
            ],
          },
          {
            name: '/home/grand/build/name18',
            value: 1,
            children: [
              {
                name: '/home/grand/build/name',
                value: 1,
                children: [
                  {
                    name: '/home/grand/build/name',
                    value: 1,
                    children: [
                      {
                        name: '/home/grand/build/name',
                        value: 1,
                        children: [
                          {
                            name: '/home/grand/build/name',
                            value: 0.5,
                          },
                          {
                            name: '/home/grand/build/name',
                            value: 0.5,
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ];
    var option2 = {
      tooltip: {
        show: true,
        formatter: (params: any) => {
          return params.name;
        },
      },
      color: color,
      title: {
        text: 'XXX',
        top: 20,
        left: 0,
        textStyle: {
          fontWeight: 'bold',
          fontSize: 18,
          color: '#14374B',
        },
      },
      legend: {
        //type:'scroll',
        show: true,
        bottom: 20,
        x: 'center',
        // data: ['干部人事']
      },
      series: {
        type: 'sunburst',
        data: data,
        radius: ['20%', '40%'],
        center: ['50%', '50%'],
        sort: undefined,
        emphasis: {
          focus: 'ancestor',
        },
        label: {
          rotate: 'tangential',
          color: '#fff',
          fontSize: 11,
          formatter: (params: any) => {
            if (params.name.length > 7) {
              return params.name.substring(0, 4) + '...';
            } else {
              return params.name;
            }
          },
        },
        levels: [
          {},
          {
            r0: '0%',
            r: '20%',
            itemStyle: {
              color: '#fff',
            },
            label: {
              color: '#000',
              fontWeight: 'bold',
              fontSize: 24,
              padding: [0, 0, 40, 0],
            },
          },
          {
            r0: '20%',
            r: '36%',
            itemStyle: {
              color: '#5FC2FF',
            },
          },
          {
            r0: '36%',
            r: '51%',
            itemStyle: {
              color: '#667ADD',
            },
          },
          {
            r0: '51%',
            r: '67%',
            itemStyle: {
              // borderWidth: 0,
              color: '#FFC701',
            },
          },
          {
            r0: '67%',
            r: '83%',
            itemStyle: {
              // borderWidth: 0,
              color: '#FF8E06',
            },
          },
          {
            r0: '83%',
            r: '100%',
            itemStyle: {
              color: '#4475C2',
            },
          },
        ],
      },
    };
    

    option2 && myChart2.setOption(option2);
  }





}
