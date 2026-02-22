export type TaskStackParamList = {
  TaskList: undefined;
  TaskDetail: {taskId: number};
  TaskForm: {taskId?: number};
  Categories: undefined;
  CategoryForm: {categoryId?: number};
};

export type TodayStackParamList = {
  TodayList: undefined;
  TodayDetail: {taskId: number};
};

export type HistoryStackParamList = {
  HistoryList: undefined;
  HistoryDetail: {taskId: number};
};

export type TabParamList = {
  Tasks: undefined;
  Today: undefined;
  NewTask: undefined;
  History: undefined;
  Settings: undefined;
};
